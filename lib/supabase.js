import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
);

/**
 * Register customer
 * @param {string} email - Customer email
 * @param {string} password - Customer password
 * @param {string} name - Customer name
 * @returns {Promise} - Registration result
 */
export async function registerCustomer(email, password, name) {
  // Register authentication user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) {
    console.error('Error registering customer:', authError);
    throw authError;
  }

  // Create customer record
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
 * Customer login
 * @param {string} email - Customer email
 * @param {string} password - Customer password
 * @returns {Promise} - Login result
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
 * Get customer information
 * @param {string} customerId - Customer ID
 * @returns {Promise} - Customer information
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
 * Create album
 * @param {string} customerId - Customer ID
 * @param {string} title - Album title
 * @param {string} description - Album description
 * @returns {Promise} - Album creation result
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
 * Get customer albums list
 * @param {string} customerId - Customer ID
 * @returns {Promise} - Albums list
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
 * Get album details
 * @param {string} albumId - Album ID
 * @returns {Promise} - Album details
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
 * Update album status
 * @param {string} albumId - Album ID
 * @param {string} status - New status
 * @param {string} arweaveUrl - Arweave URL (optional)
 * @returns {Promise} - Update result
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