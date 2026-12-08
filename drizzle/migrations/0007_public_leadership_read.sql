DROP POLICY "Public reads site team" ON public.team_members;
CREATE POLICY "Public reads site team" ON public.team_members FOR SELECT TO anon, authenticated USING (show_on_site OR is_leadership);
DROP POLICY "Public reads site team photos" ON storage.objects;
CREATE POLICY "Public reads site team photos" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'team-photos' AND EXISTS (SELECT 1 FROM public.team_members t WHERE (t.show_on_site OR t.is_leadership) AND t.photo_url = 'team-photos/' || storage.objects.name));