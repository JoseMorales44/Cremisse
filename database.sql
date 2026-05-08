-- Supabase Schema for Cremisse E-Commerce MVP

-- 1. Create Roles Enum
CREATE TYPE user_role AS ENUM ('client', 'admin', 'dispatcher', 'driver');

CREATE TYPE order_status AS ENUM ('pending', 'paid', 'preparing', 'dispatched', 'delivered', 'cancelled');
CREATE TYPE payment_method_enum AS ENUM ('nequi', 'cash_on_delivery');
CREATE TYPE payment_status_enum AS ENUM ('pending', 'completed');
CREATE TYPE delivery_status_enum AS ENUM ('pending', 'confirmed', 'in_transit', 'dispatched', 'delivered');

CREATE TABLE public.deliveries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE UNIQUE,
  driver_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  delivery_status delivery_status_enum DEFAULT 'pending'::delivery_status_enum NOT NULL,
  current_location TEXT,
  estimated_delivery_time TIMESTAMP WITH TIME ZONE,
  actual_delivery_time TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
CREATE INDEX idx_deliveries_driver ON public.deliveries(driver_id);
CREATE INDEX idx_deliveries_order ON public.deliveries(order_id);

-- 2. Extend Users (We use public.users tied to auth.users)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  role user_role DEFAULT 'client'::user_role NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Products Table
CREATE TABLE public.products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Create Orders Table

CREATE TABLE public.orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id),
  status order_status DEFAULT 'pending'::order_status NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  payment_method payment_method_enum NOT NULL,
  payment_status payment_status_enum DEFAULT 'pending'::payment_status_enum NOT NULL,
  delivery_address TEXT NOT NULL,
  delivery_instructions TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Create Order Items Table
CREATE TABLE public.order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id),
  quantity INTEGER NOT NULL,
  price_at_time DECIMAL(10,2) NOT NULL
);

-- 6. Row Level Security Policies (RLS)

-- ENABLE RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- Products: Everyone can read active products. Admins can do anything.
CREATE POLICY "Public profiles are viewable by everyone." ON public.products FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage products" ON public.products USING (
  EXISTS (SELECT 1 FROM public.users WHERE users.id = auth.uid() AND users.role = 'admin')
);

-- Orders: Clients can view their own orders and insert new orders. 
-- Dispatchers and Admins can view/update all.
CREATE POLICY "Users can create and view their own orders" ON public.orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own orders" ON public.orders FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins and dispatchers can view all orders" ON public.orders FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.users WHERE users.id = auth.uid() AND users.role IN ('admin', 'dispatcher'))
);
CREATE POLICY "Admins and dispatchers can update orders" ON public.orders FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.users WHERE users.id = auth.uid() AND users.role IN ('admin', 'dispatcher'))
);

-- Sample Data Insert for Cremisse Single Can
INSERT INTO public.products (name, description, price, is_active)
VALUES ('Cremisse Single Can', 'Delicioso postre de crema. Premium calidad y sabor inigualable.', 13000, true);
