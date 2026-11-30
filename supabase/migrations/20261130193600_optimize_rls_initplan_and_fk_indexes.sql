-- 1. Add covering indexes for unindexed foreign keys
CREATE INDEX IF NOT EXISTS idx_class_registrations_user_id ON public.class_registrations (user_id);
CREATE INDEX IF NOT EXISTS idx_community_post_comments_post_id ON public.community_post_comments (post_id);
CREATE INDEX IF NOT EXISTS idx_community_post_comments_user_id ON public.community_post_comments (user_id);
CREATE INDEX IF NOT EXISTS idx_community_post_reactions_user_id ON public.community_post_reactions (user_id);
CREATE INDEX IF NOT EXISTS idx_community_posts_user_id ON public.community_posts (user_id);

-- 2. Optimize RLS policies so auth.uid()/auth.jwt() evaluate once per statement
ALTER POLICY "brokers admin write" ON public.brokers USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "case_studies admin delete" ON public.case_studies USING (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "case_studies owner read" ON public.case_studies USING (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "case_studies owner update" ON public.case_studies USING (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role))) WITH CHECK (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "case_studies owner write" ON public.case_studies WITH CHECK ((user_id = (select auth.uid())));
ALTER POLICY "certificates admin write" ON public.certificates USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "certificates owner read" ON public.certificates USING (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "Users can register for classes" ON public.class_registrations WITH CHECK ((((select auth.uid()) = user_id) AND (cedula IS NOT NULL) AND is_valid_uruguayan_cedula(cedula) AND (email = ((select auth.jwt()) ->> 'email'::text))));
ALTER POLICY "Users can view own class registrations" ON public.class_registrations USING (((select auth.uid()) = user_id));
ALTER POLICY "class_registrations admin delete" ON public.class_registrations USING (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "class_registrations admin read" ON public.class_registrations USING (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "class_registrations admin write" ON public.class_registrations USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "class_sessions admin write" ON public.class_sessions USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "class_sessions public read active" ON public.class_sessions USING (((is_active = true) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "cohorts admin write" ON public.cohorts USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "cohorts public read active" ON public.cohorts USING (((is_active = true) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "Authenticated can create comments" ON public.community_post_comments WITH CHECK (((select auth.uid()) = user_id));
ALTER POLICY "Users delete their own comments or admins" ON public.community_post_comments USING ((((select auth.uid()) = user_id) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "Users update their own comments" ON public.community_post_comments USING (((select auth.uid()) = user_id)) WITH CHECK (((select auth.uid()) = user_id));
ALTER POLICY "Users manage own reactions - delete" ON public.community_post_reactions USING (((select auth.uid()) = user_id));
ALTER POLICY "Users manage own reactions - insert" ON public.community_post_reactions WITH CHECK (((select auth.uid()) = user_id));
ALTER POLICY "community_posts admin write" ON public.community_posts USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "community_posts public read" ON public.community_posts USING (((is_published = true) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "contact_messages admin delete" ON public.contact_messages USING (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "contact_messages admin read" ON public.contact_messages USING (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "contact_messages admin write" ON public.contact_messages USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "content_items admin write" ON public.content_items USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "content_items public read" ON public.content_items USING (((is_published = true) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "event_registrations owner all" ON public.event_registrations USING (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role))) WITH CHECK (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "events admin write" ON public.events USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "events public read active" ON public.events USING (((is_active = true) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "landing_page_widgets owner all" ON public.landing_page_widgets USING (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role))) WITH CHECK (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "lesson_progress owner all" ON public.lesson_progress USING (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role))) WITH CHECK (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "lessons admin write" ON public.lessons USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "lessons public read" ON public.lessons USING (((is_published = true) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "Own flags delete" ON public.math_exercise_flags USING (((select auth.uid()) = user_id));
ALTER POLICY "Own flags insert" ON public.math_exercise_flags WITH CHECK (((select auth.uid()) = user_id));
ALTER POLICY "Own flags select" ON public.math_exercise_flags USING (((select auth.uid()) = user_id));
ALTER POLICY "Users manage own math progress" ON public.math_exercise_progress USING (((select auth.uid()) = user_id)) WITH CHECK (((select auth.uid()) = user_id));
ALTER POLICY "Authors delete maths attachments" ON public.maths_forum_attachments USING ((((select auth.uid()) = user_id) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "Users attach files to own posts" ON public.maths_forum_attachments WITH CHECK ((((select auth.uid()) = user_id) AND (EXISTS ( SELECT 1
   FROM maths_forum_posts p
  WHERE ((p.id = maths_forum_attachments.post_id) AND (p.user_id = (select auth.uid())))))));
ALTER POLICY "Authenticated users create maths comments" ON public.maths_forum_comments WITH CHECK (((select auth.uid()) = user_id));
ALTER POLICY "Authors delete maths comments" ON public.maths_forum_comments USING ((((select auth.uid()) = user_id) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "Authors update maths comments" ON public.maths_forum_comments USING ((((select auth.uid()) = user_id) OR has_role((select auth.uid()), 'admin'::app_role))) WITH CHECK ((((select auth.uid()) = user_id) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "Authenticated users create maths posts" ON public.maths_forum_posts WITH CHECK (((select auth.uid()) = user_id));
ALTER POLICY "Authors delete maths posts" ON public.maths_forum_posts USING ((((select auth.uid()) = user_id) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "Authors update maths posts" ON public.maths_forum_posts USING ((((select auth.uid()) = user_id) OR has_role((select auth.uid()), 'admin'::app_role))) WITH CHECK ((((select auth.uid()) = user_id) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "Users create own maths reactions" ON public.maths_forum_reactions WITH CHECK (((select auth.uid()) = user_id));
ALTER POLICY "Users delete own maths reactions" ON public.maths_forum_reactions USING ((((select auth.uid()) = user_id) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "newsletter_subscribers admin delete" ON public.newsletter_subscribers USING (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "newsletter_subscribers admin read" ON public.newsletter_subscribers USING (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "newsletter_subscribers admin write" ON public.newsletter_subscribers USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "partner_inquiries admin delete" ON public.partner_inquiries USING (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "partner_inquiries admin read" ON public.partner_inquiries USING (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "partner_inquiries admin write" ON public.partner_inquiries USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "partners admin write" ON public.partners USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "Holdings delete own portfolio" ON public.portfolio_holdings USING ((EXISTS ( SELECT 1
   FROM portfolios p
  WHERE ((p.id = portfolio_holdings.portfolio_id) AND (p.user_id = (select auth.uid()))))));
ALTER POLICY "Holdings insert own portfolio" ON public.portfolio_holdings WITH CHECK ((EXISTS ( SELECT 1
   FROM portfolios p
  WHERE ((p.id = portfolio_holdings.portfolio_id) AND (p.user_id = (select auth.uid()))))));
ALTER POLICY "Holdings read own portfolio" ON public.portfolio_holdings USING ((EXISTS ( SELECT 1
   FROM portfolios p
  WHERE ((p.id = portfolio_holdings.portfolio_id) AND (p.user_id = (select auth.uid()))))));
ALTER POLICY "Holdings update own portfolio" ON public.portfolio_holdings USING ((EXISTS ( SELECT 1
   FROM portfolios p
  WHERE ((p.id = portfolio_holdings.portfolio_id) AND (p.user_id = (select auth.uid())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM portfolios p
  WHERE ((p.id = portfolio_holdings.portfolio_id) AND (p.user_id = (select auth.uid()))))));
ALTER POLICY "portfolio_transactions owner all" ON public.portfolio_transactions USING ((EXISTS ( SELECT 1
   FROM portfolios p
  WHERE ((p.id = portfolio_transactions.portfolio_id) AND ((p.user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role)))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM portfolios p
  WHERE ((p.id = portfolio_transactions.portfolio_id) AND ((p.user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role))))));
ALTER POLICY "portfolios owner all" ON public.portfolios USING (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role))) WITH CHECK (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "Profiles insert own" ON public.profiles WITH CHECK (((select auth.uid()) = user_id));
ALTER POLICY "Profiles select own" ON public.profiles USING ((((select auth.uid()) = user_id) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "Profiles update own" ON public.profiles USING ((((select auth.uid()) = user_id) OR has_role((select auth.uid()), 'admin'::app_role))) WITH CHECK ((((select auth.uid()) = user_id) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "Users manage their own referral code" ON public.referral_codes USING (((select auth.uid()) = user_id)) WITH CHECK (((select auth.uid()) = user_id));
ALTER POLICY "Users see referrals they made or received" ON public.referrals USING ((((select auth.uid()) = referrer_user_id) OR ((select auth.uid()) = referred_user_id)));
ALTER POLICY "user_preferences owner all" ON public.user_preferences USING (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role))) WITH CHECK (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role)));
ALTER POLICY "user_roles admin write" ON public.user_roles USING (has_role((select auth.uid()), 'admin'::app_role)) WITH CHECK (has_role((select auth.uid()), 'admin'::app_role));
ALTER POLICY "user_roles select own" ON public.user_roles USING (((user_id = (select auth.uid())) OR has_role((select auth.uid()), 'admin'::app_role)));
