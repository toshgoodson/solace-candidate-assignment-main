ALTER TABLE "specialties" ADD PRIMARY KEY ("id");--> statement-breakpoint
ALTER TABLE "specialties" ADD COLUMN "advocate_id" serial NOT NULL;