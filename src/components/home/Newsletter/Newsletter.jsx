import { FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';

import Container from '../../common/Container';
import Button from '../../common/Button';

function Newsletter() {
  return (
    <section className="py-16">
      <Container>
        <div className="rounded-2xl bg-slate-100 p-6 md:p-8">
          <div className="space-y-2 text-center">
            <h3 className="text-2xl font-black text-slate-900">ثبت نام در خبرنامه فروشگاه ما</h3>
            <p className="text-sm text-slate-600">
              اولین نفر باشید که از جدیدترین محصولات، جشنواره ها و پیشنهادهای ویژه با خبر می شوید.
            </p>
          </div>

          <form className="mx-auto mt-6 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="ایمیل شما"
              className="h-12 flex-1 rounded-full border border-slate-200 bg-white px-4 text-sm outline-none"
            />
            <Button className="h-12">ثبت</Button>
          </form>

          <div className="mt-8 flex items-center justify-center gap-4 text-slate-500">
            <a href="/" className="transition hover:text-slate-900" aria-label="Twitter">
              <FiTwitter size={17} />
            </a>
            <a href="/" className="transition hover:text-slate-900" aria-label="Facebook">
              <FiFacebook size={17} />
            </a>
            <a href="/" className="transition hover:text-slate-900" aria-label="Instagram">
              <FiInstagram size={17} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Newsletter;
