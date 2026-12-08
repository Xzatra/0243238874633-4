ALTER TABLE public.team_members ADD COLUMN show_on_site boolean NOT NULL DEFAULT false;
ALTER TABLE public.team_members ADD COLUMN is_leadership boolean NOT NULL DEFAULT false;
UPDATE public.team_members SET is_leadership = true WHERE (first_name, last_name) IN (('Matthew','Wiggins'),('James','Bender'),('Patrick','Miller'));
UPDATE public.team_members SET show_on_site = true WHERE (first_name, last_name) IN (('Rohan','Langford'),('Per Andreas','Hietland'),('Megan','Annan'),('Elliot','Kendrick'),('Marcus','Carter'),('Derek','Bewg'),('John','Polmear'),('Nesreen','Abudalo'));
GRANT SELECT ON public.team_members TO anon;
CREATE POLICY "Public reads site team" ON public.team_members FOR SELECT TO anon, authenticated USING (show_on_site AND NOT is_leadership);
CREATE POLICY "Public reads site team photos" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'team-photos' AND EXISTS (SELECT 1 FROM public.team_members t WHERE t.show_on_site AND NOT t.is_leadership AND t.photo_url = 'team-photos/' || storage.objects.name));