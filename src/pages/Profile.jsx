import { Fragment, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Dialog, Transition } from '@headlessui/react';
import { updateProfile } from '../store/slices/userSlice.js';
import ImageWithFallback from '../components/ImageWithFallback.jsx';

export default function Profile() {
  const dispatch = useDispatch();
  const user = useSelector(s => s.user);
  const [isEditOpen, setEditOpen] = useState(false);

  const mockPosts = useMemo(() => Array.from({ length: 9 }).map((_, i) => ({
    id: i+1,
    img: `https://source.unsplash.com/400x400/?midnight,gear,desk&sig=${i+1}`,
    desc: [
      'Night setup vibes with cyan accents and minimal clutter.',
      'New gear drop just landed—testing under low light.',
      'Dialed in a cleaner desk layout for late sessions.',
      'Tuning a keyboard for that perfect midnight sound.',
      'Lighting tweaks for a softer, focused ambience.',
      'Compact carry for creators on the move.',
      'Prototype shots—feedback welcome!',
      'Quick edit station with a portable display.',
      'Comfort-first ergonomics without losing style.'
    ][i]
  })), []);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6">
      {/* Header banner */}
      <div className="relative rounded-2xl overflow-hidden border border-midnight-800/60">
        <div className="h-40 sm:h-56 w-full bg-gradient-to-r from-midnight-900 to-midnight-800" />
        {/* Avatar */}
        <div className="absolute -bottom-8 left-6">
          <ImageWithFallback src={`https://source.unsplash.com/200x200/?portrait,person&sig=${encodeURIComponent(user.id)}`} alt={user.name} className="h-20 w-20 sm:h-24 sm:w-24 rounded-full ring-2 ring-midnight-950 object-cover" topic="person" width={200} height={200} />
        </div>
      </div>

      {/* Profile header */}
      <div className="mt-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{user.name}</h1>
          <p className="text-slate-400 text-sm">@{user.id} • {user.pronouns}</p>
          <p className="mt-2 text-slate-300 max-w-prose text-sm">{user.bio}</p>
        </div>
        <button className="btn" aria-label="Edit profile" onClick={() => setEditOpen(true)}>Edit Profile</button>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4 text-center">
        <div className="card p-3"><p className="text-slate-400 text-xs">Followers</p><p className="text-lg font-semibold">2,340</p></div>
        <div className="card p-3"><p className="text-slate-400 text-xs">Following</p><p className="text-lg font-semibold">180</p></div>
        <div className="card p-3"><p className="text-slate-400 text-xs">Posts</p><p className="text-lg font-semibold">96</p></div>
      </div>

      {/* Tabs */}
      <div className="mt-8">
        <div className="flex gap-3 border-b border-midnight-800/60">
          {['Posts','Favorites','About'].map((t, idx) => (
            <button key={t} className={`px-3 py-2 text-sm ${idx===0 ? 'text-accent-500 border-b-2 border-accent-500' : 'text-slate-400 hover:text-slate-200'}`} aria-current={idx===0 ? 'page' : undefined}>{t}</button>
          ))}
        </div>
        {/* Grid of posts/favorites */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {mockPosts.map(p => (
            <figure key={p.id} className="group relative overflow-hidden rounded-xl">
              <ImageWithFallback src={p.img} alt={`Post ${p.id}: ${p.desc}`} className="h-48 sm:h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105" topic="product,desk,gear" width={400} height={400} />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                <p className="text-xs sm:text-sm text-slate-200 line-clamp-2">{p.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Edit modal */}
      <Transition.Root show={isEditOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={() => setEditOpen(false)}>
          <Transition.Child as={Fragment} enter="ease-out duration-200" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-150" leaveFrom="opacity-100" leaveTo="opacity-0">
            <div className="fixed inset-0 bg-black/60" />
          </Transition.Child>
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <Transition.Child as={Fragment} enter="ease-out duration-200" enterFrom="opacity-0 translate-y-4" enterTo="opacity-100 translate-y-0" leave="ease-in duration-150" leaveFrom="opacity-100 translate-y-0" leaveTo="opacity-0 translate-y-4">
                <Dialog.Panel className="card w-full max-w-md p-4">
                  <Dialog.Title className="text-lg font-semibold">Edit Profile</Dialog.Title>
                  <div className="mt-4 space-y-3 text-sm">
                    <label className="block">Display Name
                      <input defaultValue={user.name} onBlur={e => dispatch(updateProfile({ name: e.target.value }))} className="mt-1 w-full rounded bg-midnight-900 border border-midnight-700 px-3 py-2" />
                    </label>
                    <label className="block">Pronouns
                      <input defaultValue={user.pronouns} onBlur={e => dispatch(updateProfile({ pronouns: e.target.value }))} className="mt-1 w-full rounded bg-midnight-900 border border-midnight-700 px-3 py-2" />
                    </label>
                    <label className="block">Bio
                      <textarea defaultValue={user.bio} onBlur={e => dispatch(updateProfile({ bio: e.target.value }))} rows={4} className="mt-1 w-full rounded bg-midnight-900 border border-midnight-700 px-3 py-2" />
                    </label>
                  </div>
                  <div className="mt-4 flex justify-end gap-2">
                    <button className="btn" onClick={() => setEditOpen(false)}>Close</button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
    </div>
  );
}


