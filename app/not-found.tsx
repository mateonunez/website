import Link from 'next/link';
import { Cover } from '@/components/mate/cover';

export default function NotFound() {
  return (
    <div className="folio">
      <Cover
        title="404"
        image="lost"
        alt="Neo and Mio at a fork in the trail with signs pointing in every direction."
        intro="I couldn’t find that page."
      >
        <Link href="/" className="folio-button">
          Take me home
        </Link>
        <Link href="/blog" className="folio-link">
          Read the blog
        </Link>
      </Cover>
    </div>
  );
}
