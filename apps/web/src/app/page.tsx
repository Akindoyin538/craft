import { redirect } from 'next/navigation';

/** Root redirects to /signin; authenticated users land on /dashboard. */
export default function Home() {
    redirect('/signin');
}
