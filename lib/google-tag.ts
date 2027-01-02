/** Google tag container (GA4 stream G-NT0SNKLGL6 is connected to it). */
export const GTM_ID = "GTM-T5JG37MT";
/** GA4 stream that `pushEvent` sends to. */
export const GA_ID = "G-NT0SNKLGL6";

/**
 * Inline head script: Consent Mode v2 defaults, then the Google tag.
 * Everything is denied until the visitor accepts, so no analytics cookies are set before consent;
 * ad storage, ad user data and ad personalisation stay denied always.
 */
export const GOOGLE_TAG_HEAD = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
var c=null;try{c=localStorage.getItem('ygt-consent')}catch(e){}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:c==='granted'?'granted':'denied',wait_for_update:500});
gtag('set','ads_data_redaction',true);
gtag('js',new Date());`;
