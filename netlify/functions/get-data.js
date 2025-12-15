const { Blobs } = require('@netlify/blobs');

exports.handler = async (event, context) => {
  try {
    const store = new Blobs({ 
      name: 'medical-data-store',
      siteID: process.env.NETLIFY_SITE_ID,
      token: process.env.NETLIFY_ACCESS_TOKEN
    });
    
    // جلب البيانات
    const data = await store.get('backup_data');
    
    if (!data) {
      return {
        statusCode: 404,
        body: JSON.stringify({ 
          success: false,
          message: 'لا توجد بيانات محفوظة' 
        })
      };
    }
    
    return {
      statusCode: 200,
      body: JSON.stringify({ 
        success: true,
        data: data
      })
    };
  } catch (error) {
    console.error('Error getting data:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        success: false,
        error: error.message 
      })
    };
  }
};