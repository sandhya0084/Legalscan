@"
import path from 'path'
import { defineConfig } from 'prisma/config'

export default defineConfig({
  schema: path.join('prisma', 'schema.prisma'),
  migrate: {
    async adapter() {
      const { PrismaMysql } = await import('@prisma/adapter-mysql')
      const { createPool } = await import('mysql2/promise')
      const pool = createPool(process.env.DATABASE_URL)
      return new PrismaMysql(pool)
    }
  }
})
"@ | Out-File -FilePath "prisma.config.ts" -Encoding UTF8