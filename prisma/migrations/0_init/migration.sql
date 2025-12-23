-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "account" (
    "account_id" VARCHAR NOT NULL,
    "password" VARCHAR NOT NULL,
    "session_id" VARCHAR NOT NULL,
    "login_fail_count" INTEGER NOT NULL,
    "azazelmode" BOOLEAN NOT NULL,

    CONSTRAINT "account_pkey" PRIMARY KEY ("account_id")
);

