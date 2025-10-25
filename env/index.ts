import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'teste', 'production'])
    .default('production'), // COMMA ADDED HERE 🎉
  DATABASE_URL: z.string(),
  PORT: z.number().default(3333),
})

// The rest of your code seems correct

const _env = envSchema.safeParse(process.env) // NOTE: You should use safeParse if checking for .success

// Corrected logic for safety:
if (_env.success === false) {
  console.error('Invalid environment variable!', _env.error.format())

  throw new Error('Invalid environment variables')
}

// Export the parsed environment variables
export const env = _env.data
