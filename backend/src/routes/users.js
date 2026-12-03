import { Router } from 'express'
import auth from '../middleware/auth.js'
import { supabase } from '../supabase.js'

const router = Router()

// `POST /api/users`
router.post('/', auth, async (req, res) => {
  const { username, displayName } = req.body ?? {}

  if (typeof username !== 'string' || !username.trim() ||
      typeof displayName !== 'string' || !displayName.trim()) {
    return res.status(400).json({ error: 'username and displayName must be non-empty strings.' })
  }

  try {
    const { error } = await supabase
      .from('users')
      .insert({ id: res.locals.user.id, username, display_name: displayName })

    if (error) throw error
  } catch (error) { return res.status(500).json({ error: 'User failed to be created.' }) }

  return res.status(201).json({ message: 'User created successfully.' })
})

export default router
