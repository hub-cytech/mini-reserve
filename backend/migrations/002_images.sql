ALTER TABLE chambres
    ADD COLUMN image_url VARCHAR(500) NULL AFTER prix;

ALTER TABLE restaurant_items
    ADD COLUMN image_url VARCHAR(500) NULL AFTER prix;
