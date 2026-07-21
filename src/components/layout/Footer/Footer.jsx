import Container from '../../common/Container';

function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white py-12">
      <Container>
        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-3 md:text-right">
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-slate-900">تیپ تک</h4>
            <p className="text-sm text-slate-500">بهترین تجربه یک خرید آنلاین سریع و مطمئن</p>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-slate-900">پشتیبانی مشتریان</h5>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>راهنمای خرید</li>
              <li>روش های ارسال</li>
              <li>پیگیری سفارش</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-slate-900">شرایط استفاده</h5>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>قوانین سایت</li>
              <li>حریم خصوصی</li>
              <li>تماس با ما</li>
            </ul>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-slate-400">
          تمامی حقوق این سایت برای فروشگاه تیپ تک محفوظ است.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
