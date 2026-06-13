import path from "path";
import { defineConfig } from "prisma/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

export default defineConfig({
  earlyAccess: true,
  schema: path.join("prisma", "schema.prisma"),
  datasource: {
    url: "postgresql://soukify:soukify123@localhost:5432/soukify",
  },
  migrate: {
    async adapter() {
      const pool = new Pool({
        connectionString: "postgresql://soukify:soukify123@localhost:5432/soukify",
      });
      return new PrismaPg(pool);
    },
  },
});
