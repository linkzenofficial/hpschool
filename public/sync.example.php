<?php
/**
 * Next Valley — Independent Tenant Website Sync Receiver Template (sync.example.php)
 *
 * Copy to sync.php and set NV_SYNC_SECRET via environment variable or replace the placeholder
 * before uploading to your web host root (public_html/sync.php).
 */

if (!defined('NV_TENANT_ID')) {
    define('NV_TENANT_ID', 27);
}
if (!defined('NV_SYNC_SECRET')) {
    define('NV_SYNC_SECRET', getenv('NV_SYNC_SECRET') ?: 'REPLACE_WITH_YOUR_NV_SYNC_SECRET');
}
if (!defined('NV_BACKEND_BASE_URL')) {
    define('NV_BACKEND_BASE_URL', 'https://api.nextvalley.in');
}
if (!defined('NV_ALLOWED_BACKEND_HOST')) {
    define('NV_ALLOWED_BACKEND_HOST', 'api.nextvalley.in');
}
if (!defined('NV_DATA_DIR')) {
    define('NV_DATA_DIR', __DIR__ . '/cms-sync');
}
if (!defined('NV_MEDIA_PUBLIC_PREFIX')) {
    define('NV_MEDIA_PUBLIC_PREFIX', '/cms-sync/media');
}
