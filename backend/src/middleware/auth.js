import { supabase } from '../supabase.js'
import { isAuthSessionMissingError } from '@supabase/supabase-js'

export default async function auth(req, res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader) {
    return res.set('WWW-Authenticate', 'Bearer')
      .status(401).json({ error: 'Missing Authorization header.' })
  }
  
  // Extract the Bearer token from the Authorization header using a regular expression. The regex matches the "Bearer" scheme followed by one or more spaces and captures the token.
  const bearer = /^Bearer +([A-Za-z0-9._~+/-]+=*)$/i.exec(authHeader)
  if (!bearer) {
    return res.set('WWW-Authenticate', 'Bearer')
      .status(401).json({ error: 'Invalid Authorization header.' })
  }

  // Get the captured token.
  const token = bearer[1]

  try {
    const { data: { user }, error } = await supabase.auth.getUser(token)

    // Checks if the error is a server error or a rejected credential. If it is a server error, it will throw the error which will be caught later.
    if (error) {
      const invalidCredentials = error.status === 401 || error.status === 403 ||
        error.code === 'bad_jwt' || isAuthSessionMissingError(error)
      if (!invalidCredentials) throw error
    }

    // If the error is a rejected credential or the user doesn't exist, return an error.
    if (error || !user) {
      return res.set('WWW-Authenticate', 'Bearer error="invalid_token"')
        .status(401).json({ error: 'Invalid token.' })
    }

    // Save the user for the rest of the request.
    res.locals.user = user
  } catch (error) { return res.status(500).json({ error: 'Authentication failed.' }) }

  next()
}
