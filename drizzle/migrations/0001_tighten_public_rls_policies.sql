-- 1. interventionist_click_events: validate click_type, matching interventionist record, and field lengths
DROP POLICY IF EXISTS "Public can insert click events" ON public.interventionist_click_events;
CREATE POLICY "Public can insert click events"
  ON public.interventionist_click_events
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    click_type IN (
      'card_profile',
      'card_match',
      'profile_match',
      'profile_phone',
      'profile_email',
      'profile_website'
    )
    AND EXISTS (
      SELECT 1
      FROM public.interventionists i
      WHERE i.id = interventionist_click_events.interventionist_id
        AND i.slug = interventionist_click_events.slug
    )
    AND (source_path IS NULL OR char_length(source_path) <= 500)
    AND (user_agent IS NULL OR char_length(user_agent) <= 1000)
    AND (referrer IS NULL OR char_length(referrer) <= 1000)
  );

-- 2. forum_threads: enforce default moderation fields, valid category, and input bounds
DROP POLICY IF EXISTS "Anyone can create forum threads" ON public.forum_threads;
CREATE POLICY "Anyone can create forum threads"
  ON public.forum_threads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    is_pinned = false
    AND is_locked = false
    AND reply_count = 0
    AND EXISTS (
      SELECT 1
      FROM public.forum_categories fc
      WHERE fc.id = forum_threads.category_id
    )
    AND char_length(trim(author_name)) BETWEEN 1 AND 100
    AND char_length(trim(author_email)) BETWEEN 3 AND 255
    AND position('@' IN author_email) > 1
    AND char_length(trim(title)) BETWEEN 5 AND 200
    AND char_length(trim(body)) BETWEEN 20 AND 10000
  );

DROP POLICY IF EXISTS "Anyone can read forum threads" ON public.forum_threads;
CREATE POLICY "Anyone can read forum threads"
  ON public.forum_threads
  FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.forum_categories fc
      WHERE fc.id = forum_threads.category_id
    )
  );

-- 3. forum_replies: block replies to locked threads, validate input bounds, tie reads to valid threads
DROP POLICY IF EXISTS "Anyone can create forum replies" ON public.forum_replies;
CREATE POLICY "Anyone can create forum replies"
  ON public.forum_replies
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.forum_threads ft
      WHERE ft.id = forum_replies.thread_id
        AND ft.is_locked = false
    )
    AND char_length(trim(author_name)) BETWEEN 1 AND 100
    AND char_length(trim(author_email)) BETWEEN 3 AND 255
    AND position('@' IN author_email) > 1
    AND char_length(trim(body)) BETWEEN 10 AND 5000
  );

DROP POLICY IF EXISTS "Anyone can read forum replies" ON public.forum_replies;
CREATE POLICY "Anyone can read forum replies"
  ON public.forum_replies
  FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.forum_threads ft
      WHERE ft.id = forum_replies.thread_id
    )
  );

-- 4. membership_applications: lock admin workflow columns and validate applicant inputs
DROP POLICY IF EXISTS "Anyone can submit membership application" ON public.membership_applications;
CREATE POLICY "Anyone can submit membership application"
  ON public.membership_applications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'pending'
    AND reviewed_at IS NULL
    AND welcome_email_sent_at IS NULL
    AND admin_notes IS NULL
    AND no_referral_fees = true
    AND tier_interest = 'listed'
    AND years_experience >= 0
    AND years_experience <= 80
    AND char_length(trim(full_name)) BETWEEN 2 AND 200
    AND char_length(trim(email)) BETWEEN 3 AND 255
    AND position('@' IN email) > 1
    AND char_length(trim(phone)) BETWEEN 2 AND 50
    AND char_length(trim(practice_description)) BETWEEN 10 AND 10000
    AND (business_name IS NULL OR char_length(business_name) <= 200)
    AND (business_state IS NULL OR char_length(business_state) <= 100)
    AND (website_url IS NULL OR char_length(website_url) <= 500)
    AND (cert_other IS NULL OR char_length(cert_other) <= 200)
    AND (hear_about IS NULL OR char_length(hear_about) <= 100)
    AND (coupon_code IS NULL OR char_length(coupon_code) <= 64)
  );

-- 5. family_intakes: validate required fields, allowed urgency values, and bounds
DROP POLICY IF EXISTS "Anyone can submit family intake" ON public.family_intakes;
CREATE POLICY "Anyone can submit family intake"
  ON public.family_intakes
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(trim(first_name)) BETWEEN 1 AND 150
    AND char_length(trim(email)) BETWEEN 3 AND 255
    AND position('@' IN email) > 1
    AND char_length(trim(phone)) BETWEEN 3 AND 50
    AND char_length(trim(relationship)) BETWEEN 1 AND 100
    AND char_length(trim(approximate_age)) BETWEEN 1 AND 50
    AND char_length(trim(primary_concern)) BETWEEN 1 AND 150
    AND char_length(trim(your_state)) BETWEEN 1 AND 100
    AND (their_state IS NULL OR char_length(their_state) <= 100)
    AND urgency IN ('crisis', 'week', 'month', 'exploring')
    AND (description IS NULL OR char_length(description) <= 10000)
  );

-- 6. contact_submissions: validate required fields and bounds
DROP POLICY IF EXISTS "Anyone can submit contact form" ON public.contact_submissions;
CREATE POLICY "Anyone can submit contact form"
  ON public.contact_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(trim(name)) BETWEEN 1 AND 200
    AND char_length(trim(email)) BETWEEN 3 AND 255
    AND position('@' IN email) > 1
    AND (phone IS NULL OR char_length(phone) <= 50)
    AND char_length(trim(inquiry_type)) BETWEEN 1 AND 150
    AND char_length(trim(message)) BETWEEN 1 AND 10000
  );