exports.handler = async (event, context) => {
  try {
    // يمكنك إضافة أي تحقق للاتصال هنا
    return {
      statusCode: 200,
      body: JSON.stringify({ 
        connected: true,
        timestamp: new Date().toISOString()
      })
    };
  } catch (error) {
    return {
      statusCode: 200, // نعيد 200 حتى لو فشل للاستمرار بالعمل المحلي
      body: JSON.stringify({ 
        connected: false,
        message: 'استخدم التخزين المحلي'
      })
    };
  }
};