import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://bwtevxrjabxckwglnrgv.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ3dGV2eHJqYWJ4Y2t3Z2xucmd2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQyNTM1MzcsImV4cCI6MjA3OTgyOTUzN30.BQPcF62WlIupKEZ0WsAEaUFrOnsHxYVlNfWVatGmk9c"
export const supabase = createClient(supabaseUrl, supabaseKey)
