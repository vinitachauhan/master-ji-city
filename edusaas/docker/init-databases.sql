-- Runs once when the Postgres container is first created: one control database and one per region.
CREATE DATABASE edusaas_control;
CREATE DATABASE edusaas_in;
CREATE DATABASE edusaas_us;
