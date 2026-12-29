'use client';
import Link from "next/link";
import {getLinkHref} from "~/utils/buildLink";
import {useCommonContext} from "~/context/common-context";
import {SITE_NAME} from "~/configs/site";

export default function Footer({
                                 locale,
                                 page
                               }) {
  const {setShowLoadingModal, commonText, menuText} = useCommonContext();

  const checkPageAndLoading = (toPage) => {
    if (page != toPage) {
      setShowLoadingModal(true);
    }
  }

  const rootHref = getLinkHref(locale, '');

  return (
    <footer aria-labelledby="footer-heading" className={"bg-white border border-t-gray-100"}>
      <div id="footer-heading" className="sr-only">
        Footer
      </div>
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3 md:col-span-2">
            <Link href={rootHref} className="flex items-center gap-2" title={SITE_NAME}>
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-700" aria-hidden="true"/>
              <span className="text-lg font-extrabold tracking-tight text-gray-900">{SITE_NAME}</span>
            </Link>
            <p className="max-w-xl text-sm leading-relaxed footer-desc-text">
              {commonText.footerDescText}
            </p>
          </div>
          <div>
            <div className="text-sm font-semibold leading-6 footer-leading-text">Guide</div>
            <ul role="list" className="mt-3 space-y-2">
              <li>
                <a className="text-sm leading-6 footer-link" href={`${rootHref}#methods`}>10 Real Ways to Earn</a>
              </li>
              <li>
                <a className="text-sm leading-6 footer-link" href={`${rootHref}#safety`}>Under-18 Rules</a>
              </li>
              <li>
                <a className="text-sm leading-6 footer-link" href={`${rootHref}#faq`}>FAQ</a>
              </li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold leading-6 footer-leading-text">
              {(process.env.NEXT_PUBLIC_PRIVACY_POLICY_OPEN != '0' || process.env.NEXT_PUBLIC_TERMS_OF_SERVICE_OPEN != '0') ? menuText.footerLegal : ''}
            </div>
            <ul role="list" className="mt-3 space-y-2">
              {
                process.env.NEXT_PUBLIC_PRIVACY_POLICY_OPEN != '0' ?
                  <li>
                    <Link
                      href={getLinkHref(locale, process.env.NEXT_PUBLIC_PRIVACY_POLICY_NAME)}
                      className="text-sm leading-6 footer-link"
                      onClick={() => checkPageAndLoading(process.env.NEXT_PUBLIC_PRIVACY_POLICY_NAME)}
                    >
                      {menuText.footerLegal0}
                    </Link>
                  </li>
                  :
                  null
              }
              {
                process.env.NEXT_PUBLIC_TERMS_OF_SERVICE_OPEN != '0' ?
                  <li>
                    <Link
                      href={getLinkHref(locale, process.env.NEXT_PUBLIC_TERMS_OF_SERVICE_NAME)}
                      className="text-sm leading-6 footer-link"
                      onClick={() => checkPageAndLoading(process.env.NEXT_PUBLIC_TERMS_OF_SERVICE_NAME)}
                    >
                      {menuText.footerLegal1}
                    </Link>
                  </li>
                  :
                  null
              }
              <li>
                <Link
                  href={getLinkHref(locale, 'contact')}
                  className="text-sm leading-6 footer-link"
                  onClick={() => checkPageAndLoading('contact')}
                >
                  {menuText.footerContact}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-100 pt-5 text-xs leading-relaxed text-gray-500">
          <strong className="text-gray-700">{SITE_NAME}</strong> · Practical 2026 Starter Guide. Educational resource only. Earnings vary by skill, effort, and local demand; under-18s should work with a parent or guardian.
        </div>
      </div>
    </footer>
  )
}
