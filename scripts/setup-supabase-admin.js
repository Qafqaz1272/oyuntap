require("dotenv").config();

const { createClient } = require("@supabase/supabase-js");

const email = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  throw new Error("Set valid SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, and ADMIN_EMAIL in .env first.");
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false }
});

async function setupAdmin() {
  const { data, error } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (error) throw new Error(`Could not check Supabase users: ${error.message}`);
  const existing = data.users.find((user) => user.email?.toLowerCase() === email);
  if (existing) {
    if (!existing.email_confirmed_at) {
      const { error: updateError } = await supabase.auth.admin.updateUserById(existing.id, { email_confirm: true });
      if (updateError) throw new Error(`Could not confirm the admin email: ${updateError.message}`);
    }
    console.log(`Admin email is ready for email/password sign-in: ${email}`);
    return;
  }

  const { error: createError } = await supabase.auth.admin.createUser({ email, email_confirm: true });
  if (createError) throw new Error(`Could not create the admin user: ${createError.message}`);
  console.log(`Created the admin user. Set its password in Supabase Auth before signing in: ${email}`);
}

setupAdmin().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
