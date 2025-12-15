const { Blobs } = require('@netlify/blobs');

exports.handler = async (event, context) => {
  try {
    const { data, type } = JSON.parse(event.body);
    
    // تأكد من أن Blobs مستعد
    const store = new Blobs({ 
      name: 'medical-data-store',
      siteID: process.env.NETLIFY_SITE_ID,
      token: process.env.NETLIFY_ACCESS_TOKEN
    });
    
    // حفظ البيانات
    await store.set('backup_data', data, {
      metadata: {
        type: type || 'full-backup',
        timestamp: new Date().toISOString()
      }
    });
    
    return {
      statusCode: 200,
      body: JSON.stringify({ 
        success: true,
        message: 'تم حفظ البيانات بنجاح'
      })
    };
  } catch (error) {
    console.error('Error saving data:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        success: false,
        error: error.message 
      })
    };
  }
};