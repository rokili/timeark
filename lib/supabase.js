import { createClient } from '@supabase/supabase-js';

// 初始化 Supabase 客户端
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
);

/**
 * 客户注册
 * @param {string} email - 客户邮箱
 * @param {string} password - 客户密码
 * @param {string} name - 客户姓名
 * @returns {Promise} - 注册结果
 */
export async function registerCustomer(email, password, name) {
  // 注册认证用户
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) {
    console.error('Error registering customer:', authError);
    throw authError;
  }

  // 创建客户记录
  const { data: customerData, error: customerError } = await supabase
    .from('customers')
    .insert([
      {
        id: authData.user.id,
        email: email,
        name: name,
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

  if (customerError) {
    console.error('Error creating customer record:', customerError);
    throw customerError;
  }

  return {
    user: authData.user,
    customer: customerData
  };
}

/**
 * 客户登录
 * @param {string} email - 客户邮箱
 * @param {string} password - 客户密码
 * @returns {Promise} - 登录结果
 */
export async function loginCustomer(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.error('Error logging in customer:', error);
    throw error;
  }

  return data;
}

/**
 * 获取客户信息
 * @param {string} customerId - 客户ID
 * @returns {Promise} - 客户信息
 */
export async function getCustomer(customerId) {
  const { data, error } = await supabase
    .from('customers')
    .select('*')
    .eq('id', customerId)
    .single();

  if (error) {
    console.error('Error fetching customer:', error);
    throw error;
  }

  return data;
}

/**
 * 创建相册
 * @param {string} customerId - 客户ID
 * @param {string} title - 相册标题
 * @param {string} description - 相册描述
 * @returns {Promise} - 相册创建结果
 */
export async function createAlbum(customerId, title, description) {
  const { data, error } = await supabase
    .from('albums')
    .insert([
      {
        customer_id: customerId,
        title: title,
        description: description,
        status: 'draft',
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

  if (error) {
    console.error('Error creating album:', error);
    throw error;
  }

  return data;
}

/**
 * 获取客户相册列表
 * @param {string} customerId - 客户ID
 * @returns {Promise} - 相册列表
 */
export async function getCustomerAlbums(customerId) {
  const { data, error } = await supabase
    .from('albums')
    .select('*')
    .eq('customer_id', customerId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching customer albums:', error);
    throw error;
  }

  return data;
}

/**
 * 获取相册详情
 * @param {string} albumId - 相册ID
 * @returns {Promise} - 相册详情
 */
export async function getAlbum(albumId) {
  const { data, error } = await supabase
    .from('albums')
    .select('*')
    .eq('id', albumId)
    .single();

  if (error) {
    console.error('Error fetching album:', error);
    throw error;
  }

  return data;
}

/**
 * 更新相册状态
 * @param {string} albumId - 相册ID
 * @param {string} status - 新状态
 * @param {string} arweaveUrl - Arweave URL (可选)
 * @returns {Promise} - 更新结果
 */
export async function updateAlbumStatus(albumId, status, arweaveUrl = null) {
  const updateData = {
    status: status,
    updated_at: new Date()
  };

  if (arweaveUrl) {
    updateData.arweave_url = arweaveUrl;
  }

  const { data, error } = await supabase
    .from('albums')
    .update(updateData)
    .eq('id', albumId);

  if (error) {
    console.error('Error updating album status:', error);
    throw error;
  }

  return data;
}

export { supabase };