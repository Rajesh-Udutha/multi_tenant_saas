import { Helmet, HelmetProvider } from "react-helmet-async";

const SITE_DEFAULTS = {
    title :"Multi Tenant SaaS",
    descripton: "Fully isolated workspace."
}


function PageMeta({title, description}){
    const currentTitle = title || SITE_DEFAULTS.title;
    const currentDesc = description || SITE_DEFAULTS.descripton;
    return (
      <Helmet>
        <title>{currentTitle}</title>
        <meta name="description" content={currentDesc} />

        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <meta property="og:title" content={currentTitle} />
        <meta property="og:description" content={currentDesc} />
        <meta property="og:type" content="website" />

      </Helmet>
    )
}

export const AppWrapper = ({children})=>{
    return (
        <HelmetProvider>
            {children}
        </HelmetProvider>
    )

}

export default PageMeta;