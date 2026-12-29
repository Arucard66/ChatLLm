import {getLanguageByLang, languages, languagesEn} from "~/config";
import {SITE_NAME, SITE_URL} from "~/configs/site";
import {Fragment} from "react";

const HeadInfo = ({
                    locale,
                    page,
                    title,
                    description,
                    languageList = languages,
                    isChatDetail = false,
                    chatDetail = {language: ""}
                  }) => {

  const languageListResult = process.env.NEXT_PUBLIC_SHOW_LANGUAGE != '0' ? languageList : languagesEn;

  const pageUrl = page ? `${SITE_URL}/${page}` : `${SITE_URL}/`;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description}/>
      <meta name="robots" content="index, follow"/>
      <meta property="og:site_name" content={SITE_NAME}/>
      <meta property="og:type" content="website"/>
      <meta property="og:title" content={title}/>
      <meta property="og:description" content={description}/>
      <meta property="og:url" content={pageUrl}/>
      <meta name="twitter:card" content="summary"/>
      <meta name="twitter:title" content={title}/>
      <meta name="twitter:description" content={description}/>
      {
        !isChatDetail && languageListResult.map((item) => {
          const currentPage = page;
          const hrefLang = item.code;
          if (item.lang == 'en') {
            const href = currentPage ? `${SITE_URL}/${currentPage}` : `${SITE_URL}/`;
            return <Fragment key={href + 0}>
              <link rel="alternate" hrefLang={'x-default'} href={href}/>
              <link rel="alternate" hrefLang={hrefLang} href={href}/>
            </Fragment>
          }
          const href = currentPage ? `${SITE_URL}/${item.lang}/${currentPage}` : `${SITE_URL}/${item.lang}`;
          return <link key={href + 2} rel="alternate" hrefLang={hrefLang} href={href}/>
        })
      }
      {
        !isChatDetail && languageListResult.map((item) => {
          if (locale == item.lang) {
            return <link key={pageUrl + 'canonical'} rel="canonical" hrefLang={item.code} href={pageUrl}/>
          }
        })
      }

      {
        isChatDetail ?
          chatDetail.language == 'en' ?
            <>
              <link rel="alternate" hrefLang={'x-default'} href={`${SITE_URL}/${page}`}/>
              <link rel="alternate" hrefLang={'en-US'} href={`${SITE_URL}/${page}`}/>
            </>
            :
            <>
              <link rel="alternate" hrefLang={'x-default'} href={`${SITE_URL}/${page}`}/>
              <link rel="alternate" hrefLang={'en-US'} href={`${SITE_URL}/${page}`}/>
            </>
          :
          null
      }
      {
        isChatDetail ?
          chatDetail.language == 'en' ?
            <link rel="canonical" hrefLang={'en-US'} href={`${SITE_URL}/${page}`}/>
            :
            <link rel="canonical" hrefLang={getLanguageByLang(chatDetail.language).code} href={`${SITE_URL}/${page}`}/>
          :
          null
      }
    </>
  )
}

export default HeadInfo
