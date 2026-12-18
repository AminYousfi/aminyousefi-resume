-- Schema for aminyousefi.cv resume app

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS profile (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  full_name VARCHAR(255) DEFAULT '',
  title VARCHAR(255) DEFAULT '',
  bio TEXT DEFAULT '',
  phone VARCHAR(50) DEFAULT '',
  email VARCHAR(255) DEFAULT '',
  address TEXT DEFAULT '',
  birth_date VARCHAR(50) DEFAULT '',
  photo_url TEXT DEFAULT '',
  social_links JSONB,
  custom_sections JSONB,
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id)
);

CREATE TABLE IF NOT EXISTS experiences (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  company VARCHAR(255) DEFAULT '',
  position VARCHAR(255) DEFAULT '',
  start_date VARCHAR(50) DEFAULT '',
  end_date VARCHAR(50) DEFAULT '',
  description TEXT DEFAULT '',
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS education (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  institution VARCHAR(255) DEFAULT '',
  degree VARCHAR(255) DEFAULT '',
  field VARCHAR(255) DEFAULT '',
  start_date VARCHAR(50) DEFAULT '',
  end_date VARCHAR(50) DEFAULT '',
  description TEXT DEFAULT '',
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS skills (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  level INTEGER DEFAULT 80,
  category VARCHAR(100) DEFAULT 'عمومی',
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT DEFAULT '',
  url VARCHAR(500) DEFAULT '',
  tech_stack TEXT[] DEFAULT '{}',
  image_url TEXT DEFAULT '',
  sort_order INTEGER DEFAULT 0
);
