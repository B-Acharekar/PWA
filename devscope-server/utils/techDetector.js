const detectTechnologies = (html, headers) => {
    const techList = [];
    if (html.includes('react') || html.includes('__REACT_DEVTOOLS_GLOBAL_HOOK__')) techList.push('React');
    if (html.includes('next.js') || html.includes('__NEXT_DATA__')) techList.push('Next.js');
    if (html.includes('vue') || html.includes('__VUE__')) techList.push('Vue');
    if (html.includes('wp-content')) techList.push('WordPress');
    if (html.includes('angular')) techList.push('Angular');
    
    // Check some headers
    const server = headers['server'];
    if (server) techList.push(`Server: ${server}`);
    const poweredBy = headers['x-powered-by'];
    if (poweredBy) techList.push(`Powered By: ${poweredBy}`);

    return techList;
};
module.exports = { detectTechnologies };
