ALTER TABLE payments
    ADD COLUMN est_simulation BOOLEAN NOT NULL DEFAULT TRUE;

CREATE UNIQUE INDEX uq_payments_reservation ON payments (reservation_id);
