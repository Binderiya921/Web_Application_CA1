-- Data copied from the MongoDB exports in database/
INSERT INTO "categories" ("id", "name", "description") VALUES ('6b1c463d6ffced4cc6282e4d', 'Accessories', 'Scarves, hats, socks, bags and headbands.');
--> statement-breakpoint
INSERT INTO "categories" ("id", "name", "description") VALUES ('6b1c463d6ffced4cc6282e4e', 'Clothing', 'Handmade sweaters, cardigans and other garments.');
--> statement-breakpoint
INSERT INTO "categories" ("id", "name", "description") VALUES ('6b1c463d6ffced4cc6282e4f', 'Home Decor', 'Blankets, cushions, coasters and household items.');
--> statement-breakpoint
INSERT INTO "categories" ("id", "name", "description") VALUES ('6b1c463d6ffced4cc6282e50', 'Amigurumi', 'Handmade stuffed toys.');
--> statement-breakpoint
INSERT INTO "yarns" ("id", "name", "material", "description", "price_per_50g") VALUES ('6b1c65116ffced4cc6282e74', 'Cotton', 'Natural fibre', 'A breathable, durable and absorbent yarn.', 6.5);
--> statement-breakpoint
INSERT INTO "yarns" ("id", "name", "material", "description", "price_per_50g") VALUES ('6b1c65a96ffced4cc6282e76', 'Wool', 'Natural fibre', 'A warm and elastic yarn suitable for winter projects.', 9.5);
--> statement-breakpoint
INSERT INTO "yarns" ("id", "name", "material", "description", "price_per_50g") VALUES ('6b1c65e46ffced4cc6282e78', 'Acrylic', 'Synthetic fibre', 'An affordable and versatile yarn that is easy to maintain.', 3);
--> statement-breakpoint
INSERT INTO "yarns" ("id", "name", "material", "description", "price_per_50g") VALUES ('6b1c66326ffced4cc6282e7a', 'Mohair', 'Natural fibre', 'A lightweight and fluffy yarn made from Angora goat hair.', 12.5);
--> statement-breakpoint
INSERT INTO "yarns" ("id", "name", "material", "description", "price_per_50g") VALUES ('6b1c667c6ffced4cc6282e7c', 'Alpaca', 'Natural fibre', 'A soft and warm yarn made from alpaca fibre.', 15);
--> statement-breakpoint
INSERT INTO "yarns" ("id", "name", "material", "description", "price_per_50g") VALUES ('6b1c66b46ffced4cc6282e7e', 'Cashmere', 'Natural fibre', 'A luxurious, soft and lightweight yarn.', 20);
--> statement-breakpoint
INSERT INTO "patterns" ("id", "name", "craft_type", "category", "difficulty", "yarn_type", "tools", "estimated_hours", "description", "image", "tool_size", "yarn_quantity") VALUES ('6b1c57b46ffced4cc6282e59', 'Tote Bag', 'Crochet', 'Accessories', 'Intermediate', 'Cotton', ARRAY['Crochet hook', 'Stich marker', 'Sewing needle', 'Blocking board']::text[], 6, 'A colourful tote bag.', 'tote-bag.jpg', 4, 300);
--> statement-breakpoint
INSERT INTO "patterns" ("id", "name", "craft_type", "category", "difficulty", "yarn_type", "tools", "estimated_hours", "description", "image", "tool_size", "yarn_quantity") VALUES ('6b1c57f76ffced4cc6282e5b', 'Scarf', 'Knitting', 'Accessories', 'Beginner', 'Wool', ARRAY['Circular needls', 'Stich marker', 'Sewing needle']::text[], 4, 'A simple knitted scarf suitable for beginners.', 'scarf.jpg', 5, 200);
--> statement-breakpoint
INSERT INTO "patterns" ("id", "name", "craft_type", "category", "difficulty", "yarn_type", "tools", "estimated_hours", "description", "image", "tool_size", "yarn_quantity") VALUES ('6b1c582f6ffced4cc6282e5d', 'Plane', 'Crochet', 'Amigurumi', 'Intermediate', 'Faux Fur Polyester', ARRAY['Crochet hook', 'Stich marker', 'Sewing needle', 'Stuffing']::text[], 5, 'A crocheted Plane toy.', 'plane.jpg', 6.5, 150);
--> statement-breakpoint
INSERT INTO "patterns" ("id", "name", "craft_type", "category", "difficulty", "yarn_type", "tools", "estimated_hours", "description", "image", "tool_size", "yarn_quantity") VALUES ('6b1c598a6ffced4cc6282e68', 'Flower Coaster', 'Crochet', 'Home Decor', 'Beginner', 'Acrylic', ARRAY['Crochet hook', 'Stitch marker', 'Sewing needle']::text[], 1, 'A decorative flower-shaped coaster.', 'coaster.jpg', 3.5, 50);
--> statement-breakpoint
INSERT INTO "patterns" ("id", "name", "craft_type", "category", "difficulty", "yarn_type", "tools", "estimated_hours", "description", "image", "tool_size", "yarn_quantity") VALUES ('6b1c5f546ffced4cc6282e6a', 'Sweater', 'Knitting', 'Clothing', 'Intermediate', 'Wool', ARRAY['Circular needles', 'Stitch marker', 'Sewing needle']::text[], 100, 'A knitted sweater featuring cable stitch patterns.', 'sweater.jpg', 5.5, 450);
--> statement-breakpoint
INSERT INTO "patterns" ("id", "name", "craft_type", "category", "difficulty", "yarn_type", "tools", "estimated_hours", "description", "image", "tool_size", "yarn_quantity") VALUES ('6b1c602e6ffced4cc6282e6c', 'Cardigan', 'Crochet', 'Clothing', 'Intermediate', 'Cotton', ARRAY['Crochet hook', 'Stitch marker', 'Sewing needle']::text[], 50, 'A comfortable handmade crochet cardigan.', 'cardigan.jpg', 4.5, 500);
--> statement-breakpoint
INSERT INTO "patterns" ("id", "name", "craft_type", "category", "difficulty", "yarn_type", "tools", "estimated_hours", "description", "image", "tool_size", "yarn_quantity") VALUES ('6b1c613b6ffced4cc6282e6e', 'Star Blanket', 'Crochet', 'Home Decor', 'Advanced', 'Acrylic', ARRAY['Crochet hook', 'Stitch marker', 'Sewing needle']::text[], 80, 'A star shaped blanket.', 'star-blanket.jpg', 4, 1000);
--> statement-breakpoint
INSERT INTO "patterns" ("id", "name", "craft_type", "category", "difficulty", "yarn_type", "tools", "estimated_hours", "description", "image", "tool_size", "yarn_quantity") VALUES ('6b1c624c6ffced4cc6282e70', 'Bucket Hat', 'Crochet', 'Accessories', 'Beginner', 'Cotton', ARRAY['Crochet hook', 'Stitch marker', 'Sewing needle']::text[], 5, 'A lightweight crochet hat for summer.', 'bucket-hat.jpg', 4, 120);
