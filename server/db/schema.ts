import {
  pgTable,
  serial,
  varchar,
  text,
  decimal,
  timestamp,
  integer,
} from "drizzle-orm/pg-core";

// --------------------- USERS ---------------------
export const user = pgTable("user", {
  userid: serial("userid").primaryKey(),
  email: varchar("email", { length: 50 }).notNull().unique(),
  password: varchar("password", { length: 50 }).notNull(),
  account_type: varchar("account_type", { length: 50 }).notNull(),
  stoken: varchar("stoken", { length: 10 }).notNull(),
  wallet_address: varchar("wallet_address", { length: 100 }).notNull(),
  email_status: varchar("email_status", { length: 6 })
    .default("false")
    .notNull(),
  kyc_status: varchar("kyc_status", { length: 6 }).default("false").notNull(),
  user_type: varchar("user_type", { length: 6 }).default("USER").notNull(),
  photo: varchar("photo", { length: 50 }).default("default.png").notNull(),
  phone: varchar("phone", { length: 50 }),
  country: varchar("country", { length: 50 }),
  city: varchar("city", { length: 20 }),
  address: varchar("address", { length: 50 }),
  zipcode: varchar("zipcode", { length: 10 }),
  dob: varchar("dob", { length: 8 }),
  fullname: varchar("fullname", { length: 50 }),
  currency: varchar("currency", { length: 6 }).default("$").notNull(),
  frontimage: varchar("frontimage", { length: 100 }),
  backimage: varchar("backimage", { length: 100 }),
  current_trader: varchar("current_trader", { length: 50 }),
  win_rate: varchar("win_rate", { length: 50 }),
  trade_status: varchar("trade_status", { length: 50 }),
  trader_profit: varchar("trader_profit", { length: 50 }),
  copiers: varchar("copiers", { length: 50 }),
  profit: varchar("profit", { length: 100 }).default("0.00").notNull(),
  deposit: varchar("deposit", { length: 100 }).default("0.00").notNull(),
  withdrawal: varchar("withdrawal", { length: 100 }).default("0.00").notNull(),
  bonus: varchar("bonus", { length: 100 }).default("0.00").notNull(),
  activeplan: varchar("activeplan", { length: 100 }).default("NONE"),
  planamount: varchar("planamount", { length: 100 }).default("0.00").notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

// --------------------- USER BALANCES ---------------------
export const user_balances = pgTable("user_balances", {
  balance_id: serial("balance_id").primaryKey(),
  userid: integer("userid"),
  coin_id: integer("coin_id"),
  available_balance: decimal("available_balance", {
    precision: 18,
    scale: 2,
  }).default("0.00"),
  on_order_balance: decimal("on_order_balance", {
    precision: 18,
    scale: 2,
  }).default("0.00"),
  staked_balance: decimal("staked_balance", {
    precision: 18,
    scale: 2,
  }).default("0.00"),
});

// --------------------- COINS ---------------------
export const coins = pgTable("coins", {
  coin_id: serial("coin_id").primaryKey(),
  coin_name: varchar("coin_name", { length: 100 }).notNull(),
  coin_title: varchar("coin_title", { length: 100 }).notNull(),
  coin_rate: decimal("coin_rate", { precision: 10, scale: 3 }).notNull(),
  photo: varchar("photo", { length: 200 }).notNull(),
  with_min: varchar("with_min", { length: 50 }).notNull(),
  with_max: varchar("with_max", { length: 50 }).notNull(),
  with_instructions: text("with_instructions").notNull(),
  deposit_instructions: text("deposit_instructions").notNull(),
  deposit_address: varchar("deposit_address", { length: 100 })
    .notNull()
    .default("Please contact support for wallet address"),
  percent: varchar("percent", { length: 50 }).notNull(),
  coin_visible: varchar("coin_visible", { length: 11 })
    .default("true")
    .notNull(),
  type: varchar("type", { length: 50 }),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});

// --------------------- COPYTRADER ---------------------
export const copytrader = pgTable("copytrader", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  photo: varchar("photo", { length: 255 }).notNull(),
  notrades: varchar("notrades", { length: 100 }).notNull(),
  nocopiers: varchar("nocopiers", { length: 100 }).notNull(),
  status: varchar("status", { length: 50 }).notNull(),
  nowins: varchar("nowins", { length: 100 }).notNull(),
  rank: varchar("rank", { length: 50 }).notNull(),
  strategy_desc: text("strategy_desc").notNull(),
  noloss: varchar("noloss", { length: 100 }).notNull(),
  profit: varchar("profit", { length: 100 }).notNull(),
  loss: varchar("loss", { length: 50 }).notNull(),
  edate: varchar("edate", { length: 100 }).notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  commision: varchar("commision", { length: 100 }).default("100").notNull(),
});

// --------------------- NEWS ---------------------
export const news = pgTable("news", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  author: varchar("author", { length: 100 }).notNull(),
  type: varchar("type", { length: 100 }).notNull(),
  mylink: varchar("mylink", { length: 200 }),
  photo: varchar("photo", { length: 255 }).notNull(),
  date: timestamp("date").defaultNow().notNull(),
});

// --------------------- STAKED RECORDS ---------------------
export const staked_records = pgTable("staked_records", {
  id: serial("id").primaryKey(),
  userid: integer("userid").notNull(),
  plan_id: integer("plan_id").notNull(),
  title: varchar("title", { length: 100 }).notNull(),
  apy: varchar("apy", { length: 15 }).notNull(),
  amount: decimal("amount", { precision: 18, scale: 8 }).notNull(),
  start_date: timestamp("start_date").defaultNow().notNull(),
  lock_period: integer("lock_period").notNull(),
  status: varchar("status", { length: 11 }).default("active"),
});

// --------------------- STAKING PLANS ---------------------
export const staking_plans = pgTable("staking_plans", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  coin: varchar("coin", { length: 100 }).notNull(),
  apy: varchar("apy", { length: 50 }).notNull(),
  lock_period: integer("lock_period").notNull(),
  minimum_amount: decimal("minimum_amount", { precision: 18, scale: 8 })
    .default("0.00000000")
    .notNull(),
  maximum_amount: varchar("maximum_amount", { length: 100 }).notNull(),
  type: varchar("type", { length: 15 }).default("Locked").notNull(),
  status: varchar("status", { length: 10 }).default("true").notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
});

// --------------------- TRADE ---------------------
export const trade = pgTable("trade", {
  id: serial("id").primaryKey(),
  volume: varchar("volume", { length: 100 }).notNull(),
  userid: varchar("userid", { length: 100 }).notNull(),
  coin_id: integer("coin_id").notNull(),
  trade_result: varchar("trade_result", { length: 100 }).notNull(),
  sl: varchar("sl", { length: 100 }).notNull(),
  tp: varchar("tp", { length: 100 }).notNull(),
  type: varchar("type", { length: 100 }).notNull(),
  symbol: varchar("symbol", { length: 100 }).notNull(),
  status: varchar("status", { length: 100 }).notNull(),
  expired_time: varchar("expired_time", { length: 100 }).notNull(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  bgat: varchar("bgat", { length: 100 }).default("0"),
  sdat: varchar("sdat", { length: 100 }).default("0"),
  mdat: varchar("mdat", { length: 100 }).default("0"),
  trade_signal: varchar("trade_signal", { length: 50 }).default("Processing"),
  coin_name: varchar("coin_name", { length: 50 }),
});

// --------------------- TRADING PLANS ---------------------
export const tradingplans = pgTable("tradingplans", {
  id: serial("id").primaryKey(),
  plan_name: varchar("plan_name", { length: 50 }).notNull(),
  plan_des: varchar("plan_des", { length: 100 }).notNull(),
  min_ins: varchar("min_ins", { length: 100 }).notNull(),
  max_ins: varchar("max_ins", { length: 100 }).notNull(),
  days_duration: varchar("days_duration", { length: 100 }).notNull(),
  daily_interest_rate: varchar("daily_interest_rate", {
    length: 100,
  }).notNull(),
  status: varchar("status", { length: 50 }).notNull(),
});

// --------------------- TRANSACTION HISTORY ---------------------
export const transactionhistory = pgTable("transactionhistory", {
  id: serial("id").primaryKey(),
  coin_id: integer("coin_id").notNull(),
  userid: varchar("userid", { length: 100 }).notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  status: varchar("status", { length: 100 }).notNull(),
  method: varchar("method", { length: 100 }).notNull(),
  trans_time: timestamp("trans_time").defaultNow().notNull(),
  trans_id: varchar("trans_id", { length: 100 }).notNull(),
  amount: varchar("amount", { length: 100 }).notNull(),
  type: varchar("type", { length: 100 }).notNull(),
  deposit_info: text("deposit_info"),
  withdraw_info: text("withdraw_info"),
  copytrade_info: text("copytrade_info"),
  mining_info: text("mining_info"),
  auto: varchar("auto", { length: 5 }),
  photo: varchar("photo", { length: 100 }),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});
