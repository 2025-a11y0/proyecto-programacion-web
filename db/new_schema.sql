
-- =====================================================
-- SISTEMA DE PEDIDOS PARA LOCALES UNIVERSITARIOS
-- PostgreSQL / Supabase
-- =====================================================

-- =====================================================
-- HU-1: CUENTA Y ACCESO
-- =====================================================

CREATE TABLE profiles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(30) NOT NULL,
    created TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(45) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    reset_token VARCHAR(100),
    reset_token_expires TIMESTAMP WITHOUT TIME ZONE,
    verification_token VARCHAR(100),
    email_verified_at TIMESTAMP WITHOUT TIME ZONE,
    failed_attempts INT DEFAULT 0,
    locked_until TIMESTAMP WITHOUT TIME ZONE,
    is_blocked BOOLEAN DEFAULT FALSE,
    created TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    profile_id INT NOT NULL REFERENCES profiles(id)
);

CREATE TABLE diners (
    id SERIAL PRIMARY KEY,
    names VARCHAR(45) NOT NULL,
    last_names VARCHAR(100) NOT NULL,
    phone VARCHAR(15),
    user_id INT NOT NULL UNIQUE REFERENCES users(id),
    created TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE logs (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id),
    description VARCHAR(100) NOT NULL,
    created TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- HU-2: LOCAL Y CARTA
-- =====================================================

CREATE TABLE campus_sites (
    id SERIAL PRIMARY KEY,
    name VARCHAR(40) NOT NULL
);

CREATE TABLE venue_statuses (
    id SERIAL PRIMARY KEY,
    name VARCHAR(30) NOT NULL
);

CREATE TABLE venues (
    id SERIAL PRIMARY KEY,
    business_name VARCHAR(60) NOT NULL,
    ruc VARCHAR(11) NOT NULL UNIQUE,
    email VARCHAR(45) NOT NULL,
    phone VARCHAR(15),
    description TEXT,
    campus_location VARCHAR(100),
    logo_url VARCHAR(100),
    pickup_slot_minutes INT,
    campus_site_id INT NOT NULL REFERENCES campus_sites(id),
    venue_status_id INT NOT NULL REFERENCES venue_statuses(id),
    user_id INT NOT NULL REFERENCES users(id),
    created TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE venue_photos (
    id SERIAL PRIMARY KEY,
    venue_id INT NOT NULL REFERENCES venues(id),
    url VARCHAR(100) NOT NULL
);

CREATE TABLE venue_schedules (
    id SERIAL PRIMARY KEY,
    venue_id INT NOT NULL REFERENCES venues(id),
    weekday SMALLINT NOT NULL,
    opens_at TIME,
    closes_at TIME,
    is_closed BOOLEAN DEFAULT FALSE
);

CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    venue_id INT NOT NULL REFERENCES venues(id),
    name VARCHAR(40) NOT NULL
);

CREATE TABLE product_availabilities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(30) NOT NULL
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(60) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    picture_url VARCHAR(100),
    prep_time_minutes INT,
    sold_out_date DATE,
    category_id INT NOT NULL REFERENCES categories(id),
    availability_id INT NOT NULL REFERENCES product_availabilities(id),
    created TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP WITHOUT TIME ZONE
);

CREATE TABLE product_option_groups (
    id SERIAL PRIMARY KEY,
    product_id INT NOT NULL REFERENCES products(id),
    name VARCHAR(40) NOT NULL,
    selection_type VARCHAR(10) NOT NULL,
    is_required BOOLEAN DEFAULT FALSE,
    max_choices INT
);

CREATE TABLE product_options (
    id SERIAL PRIMARY KEY,
    option_group_id INT NOT NULL REFERENCES product_option_groups(id),
    name VARCHAR(40) NOT NULL,
    extra_price DECIMAL(10,2) DEFAULT 0
);

-- =====================================================
-- HU-3 / HU-4: CARRITO Y PEDIDOS
-- =====================================================

CREATE TABLE order_statuses (
    id SERIAL PRIMARY KEY,
    name VARCHAR(30) NOT NULL
);

CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    code VARCHAR(10) NOT NULL,
    pickup_time TIMESTAMP WITHOUT TIME ZONE,
    subtotal DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    rejection_reason VARCHAR(200),
    cancelled_at TIMESTAMP WITHOUT TIME ZONE,
    delivered_at TIMESTAMP WITHOUT TIME ZONE,
    diner_id INT NOT NULL REFERENCES diners(id),
    venue_id INT NOT NULL REFERENCES venues(id),
    order_status_id INT NOT NULL REFERENCES order_statuses(id),
    created TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INT NOT NULL REFERENCES orders(id),
    product_id INT NOT NULL REFERENCES products(id),
    product_name VARCHAR(60) NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    quantity INT NOT NULL,
    notes VARCHAR(200)
);

CREATE TABLE order_item_options (
    id SERIAL PRIMARY KEY,
    order_item_id INT NOT NULL REFERENCES order_items(id),
    product_option_id INT NOT NULL REFERENCES product_options(id),
    group_name VARCHAR(40) NOT NULL,
    option_name VARCHAR(40) NOT NULL,
    extra_price DECIMAL(10,2) DEFAULT 0
);

-- =====================================================
-- HU-5: BANDEJA DEL LOCAL E HISTORIAL
-- =====================================================

CREATE TABLE order_status_history (
    id SERIAL PRIMARY KEY,
    order_id INT NOT NULL REFERENCES orders(id),
    order_status_id INT NOT NULL REFERENCES order_statuses(id),
    changed_by INT NOT NULL REFERENCES users(id),
    reason VARCHAR(200),
    created TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- HU-6: VALORACIONES
-- =====================================================

CREATE TABLE venue_reviews (
    id SERIAL PRIMARY KEY,
    order_id INT NOT NULL UNIQUE REFERENCES orders(id),
    diner_id INT NOT NULL REFERENCES diners(id),
    venue_id INT NOT NULL REFERENCES venues(id),
    score INT NOT NULL CHECK (score BETWEEN 1 AND 5),
    comment TEXT,
    created TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE product_reviews (
    id SERIAL PRIMARY KEY,
    venue_review_id INT NOT NULL REFERENCES venue_reviews(id),
    order_item_id INT NOT NULL UNIQUE REFERENCES order_items(id),
    product_id INT NOT NULL REFERENCES products(id),
    diner_id INT NOT NULL REFERENCES diners(id),
    score INT NOT NULL CHECK (score BETWEEN 1 AND 5),
    comment TEXT,
    created TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- HU-7: MÉTRICAS Y USUARIOS
-- =====================================================

CREATE TABLE user_blocks (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id),
    admin_id INT NOT NULL REFERENCES users(id),
    reason VARCHAR(200),
    is_active BOOLEAN DEFAULT TRUE,
    created TIMESTAMP WITHOUT TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    lifted_at TIMESTAMP WITHOUT TIME ZONE
);

-- =====================================================
-- FIN DEL SCRIPT
-- =====================================================
