CREATE TABLE "coins" (
	"coin_id" serial PRIMARY KEY NOT NULL,
	"coin_name" varchar(100) NOT NULL,
	"coin_title" varchar(100) NOT NULL,
	"coin_rate" numeric(10, 3) NOT NULL,
	"photo" varchar(200) NOT NULL,
	"with_min" varchar(50) NOT NULL,
	"with_max" varchar(50) NOT NULL,
	"with_instructions" text NOT NULL,
	"deposit_instructions" text NOT NULL,
	"deposit_address" varchar(100) DEFAULT 'Please contact support for wallet address' NOT NULL,
	"percent" varchar(50) NOT NULL,
	"coin_visible" varchar(11) DEFAULT 'true' NOT NULL,
	"type" varchar(50),
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "copytrader" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(100) NOT NULL,
	"photo" varchar(255) NOT NULL,
	"notrades" varchar(100) NOT NULL,
	"nocopiers" varchar(100) NOT NULL,
	"status" varchar(50) NOT NULL,
	"nowins" varchar(100) NOT NULL,
	"rank" varchar(50) NOT NULL,
	"strategy_desc" text NOT NULL,
	"noloss" varchar(100) NOT NULL,
	"profit" varchar(100) NOT NULL,
	"loss" varchar(50) NOT NULL,
	"edate" varchar(100) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"commision" varchar(100) DEFAULT '100' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "news" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(255) NOT NULL,
	"content" text NOT NULL,
	"author" varchar(100) NOT NULL,
	"type" varchar(100) NOT NULL,
	"mylink" varchar(200),
	"photo" varchar(255) NOT NULL,
	"date" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "staked_records" (
	"id" serial PRIMARY KEY NOT NULL,
	"userid" integer NOT NULL,
	"plan_id" integer NOT NULL,
	"title" varchar(100) NOT NULL,
	"apy" varchar(15) NOT NULL,
	"amount" numeric(18, 8) NOT NULL,
	"start_date" timestamp DEFAULT now() NOT NULL,
	"lock_period" integer NOT NULL,
	"status" varchar(11) DEFAULT 'active'
);
--> statement-breakpoint
CREATE TABLE "staking_plans" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(255) NOT NULL,
	"coin" varchar(100) NOT NULL,
	"apy" varchar(50) NOT NULL,
	"lock_period" integer NOT NULL,
	"minimum_amount" numeric(18, 8) DEFAULT '0.00000000' NOT NULL,
	"maximum_amount" varchar(100) NOT NULL,
	"type" varchar(15) DEFAULT 'Locked' NOT NULL,
	"status" varchar(10) DEFAULT 'true' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "trade" (
	"id" serial PRIMARY KEY NOT NULL,
	"volume" varchar(100) NOT NULL,
	"userid" varchar(100) NOT NULL,
	"coin_id" integer NOT NULL,
	"trade_result" varchar(100) NOT NULL,
	"sl" varchar(100) NOT NULL,
	"tp" varchar(100) NOT NULL,
	"type" varchar(100) NOT NULL,
	"symbol" varchar(100) NOT NULL,
	"status" varchar(100) NOT NULL,
	"expired_time" varchar(100) NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"bgat" varchar(100) DEFAULT '0',
	"sdat" varchar(100) DEFAULT '0',
	"mdat" varchar(100) DEFAULT '0',
	"trade_signal" varchar(50) DEFAULT 'Processing',
	"coin_name" varchar(50)
);
--> statement-breakpoint
CREATE TABLE "tradingplans" (
	"id" serial PRIMARY KEY NOT NULL,
	"plan_name" varchar(50) NOT NULL,
	"plan_des" varchar(100) NOT NULL,
	"min_ins" varchar(100) NOT NULL,
	"max_ins" varchar(100) NOT NULL,
	"days_duration" varchar(100) NOT NULL,
	"daily_interest_rate" varchar(100) NOT NULL,
	"status" varchar(50) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "transactionhistory" (
	"id" serial PRIMARY KEY NOT NULL,
	"coin_id" integer NOT NULL,
	"userid" varchar(100) NOT NULL,
	"name" varchar(100) NOT NULL,
	"status" varchar(100) NOT NULL,
	"method" varchar(100) NOT NULL,
	"trans_time" timestamp DEFAULT now() NOT NULL,
	"trans_id" varchar(100) NOT NULL,
	"amount" varchar(100) NOT NULL,
	"type" varchar(100) NOT NULL,
	"deposit_info" text,
	"withdraw_info" text,
	"copytrade_info" text,
	"mining_info" text,
	"auto" varchar(5),
	"photo" varchar(100),
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user" (
	"userid" serial PRIMARY KEY NOT NULL,
	"email" varchar(50) NOT NULL,
	"password" varchar(50) NOT NULL,
	"account_type" varchar(50) NOT NULL,
	"stoken" varchar(10) NOT NULL,
	"wallet_address" varchar(100) NOT NULL,
	"email_status" varchar(6) DEFAULT 'false' NOT NULL,
	"kyc_status" varchar(6) DEFAULT 'false' NOT NULL,
	"user_type" varchar(6) DEFAULT 'USER' NOT NULL,
	"photo" varchar(50) DEFAULT 'default.png' NOT NULL,
	"phone" varchar(50),
	"country" varchar(50),
	"city" varchar(20),
	"address" varchar(50),
	"zipcode" varchar(10),
	"dob" varchar(8),
	"fullname" varchar(50),
	"currency" varchar(6) DEFAULT '$' NOT NULL,
	"frontimage" varchar(100),
	"backimage" varchar(100),
	"current_trader" varchar(50),
	"win_rate" varchar(50),
	"trade_status" varchar(50),
	"trader_profit" varchar(50),
	"copiers" varchar(50),
	"profit" varchar(100) DEFAULT '0.00' NOT NULL,
	"deposit" varchar(100) DEFAULT '0.00' NOT NULL,
	"withdrawal" varchar(100) DEFAULT '0.00' NOT NULL,
	"bonus" varchar(100) DEFAULT '0.00' NOT NULL,
	"activeplan" varchar(100) DEFAULT 'NONE',
	"planamount" varchar(100) DEFAULT '0.00' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "user_balances" (
	"balance_id" serial PRIMARY KEY NOT NULL,
	"userid" integer,
	"coin_id" integer,
	"available_balance" numeric(18, 2) DEFAULT '0.00',
	"on_order_balance" numeric(18, 2) DEFAULT '0.00',
	"staked_balance" numeric(18, 2) DEFAULT '0.00'
);
