<?php
require_once __DIR__ . '/config.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

function slugify($text) {
    $text = strtolower(trim((string) $text));
    $text = preg_replace('/[^a-z0-9]+/', '-', $text);
    $text = trim($text, '-');
    return $text !== '' ? substr($text, 0, 140) : 'itinerary-' . time();
}

function ensureUniqueSlug($pdo, $desiredSlug, $excludeId = null) {
    $base = slugify($desiredSlug);
    $candidate = $base;
    $counter = 2;

    while (true) {
        if ($excludeId !== null) {
            $stmt = $pdo->prepare('SELECT id FROM itineraries WHERE slug = ? AND id != ? LIMIT 1');
            $stmt->execute([$candidate, (int) $excludeId]);
        } else {
            $stmt = $pdo->prepare('SELECT id FROM itineraries WHERE slug = ? LIMIT 1');
            $stmt->execute([$candidate]);
        }
        if (!$stmt->fetch()) {
            return $candidate;
        }
        $candidate = $base . '-' . $counter;
        $counter++;
    }
}

function hydrateRow($row) {
    if (!$row) {
        return null;
    }
    $extra = json_decode($row['data_json'] ?? '{}', true);
    if (!is_array($extra)) {
        $extra = [];
    }
    return [
        'id' => (int) $row['id'],
        'slug' => $row['slug'],
        'title' => $row['title'],
        'destinationName' => $row['destination_name'],
        'destinationSlug' => $row['destination_slug'],
        'category' => $row['category'],
        'theme' => $row['theme'],
        'nights' => (int) $row['nights'],
        'daysCount' => (int) $row['days_count'],
        'travelDates' => $row['travel_dates'],
        'guestsSummary' => $row['guests_summary'],
        'roomsSummary' => $row['rooms_summary'],
        'mealPlan' => $row['meal_plan'],
        'hotelCategory' => $row['hotel_category'],
        'coverImage' => $row['cover_image'],
        'visibility' => $row['visibility'],
        'priceMode' => $row['price_mode'],
        'priceDisplay' => $row['price_display'],
        'summary' => $row['summary'],
        'isPublished' => (bool) $row['is_published'],
        'createdAt' => $row['created_at'],
        'updatedAt' => $row['updated_at'],
        'pricingTiers' => $extra['pricingTiers'] ?? [],
        'supplements' => $extra['supplements'] ?? [],
        'hotels' => $extra['hotels'] ?? [],
        'days' => $extra['days'] ?? [],
        'inclusions' => $extra['inclusions'] ?? [],
        'exclusions' => $extra['exclusions'] ?? [],
        'flights' => $extra['flights'] ?? [],
        'cancellationPolicy' => $extra['cancellationPolicy'] ?? [],
        'paymentTerms' => $extra['paymentTerms'] ?? '',
        'termsNotes' => $extra['termsNotes'] ?? [],
        'specialCategories' => $extra['specialCategories'] ?? [],
        'rawText' => $extra['rawText'] ?? '',
    ];
}

function buildPayloadColumns($body) {
    $allowedCategories = ['domestic', 'outbound', 'inbound', 'weddings', 'mice'];
    $category = in_array($body['category'] ?? '', $allowedCategories, true)
        ? $body['category']
        : 'domestic';

    $visibility = ($body['visibility'] ?? 'public') === 'private' ? 'private' : 'public';
    $allowedPriceModes = ['exact', 'tiers', 'request'];
    $priceMode = in_array($body['priceMode'] ?? '', $allowedPriceModes, true)
        ? $body['priceMode']
        : 'exact';

    $extra = [
        'pricingTiers' => is_array($body['pricingTiers'] ?? null) ? $body['pricingTiers'] : [],
        'supplements' => is_array($body['supplements'] ?? null) ? $body['supplements'] : [],
        'hotels' => is_array($body['hotels'] ?? null) ? $body['hotels'] : [],
        'days' => is_array($body['days'] ?? null) ? $body['days'] : [],
        'inclusions' => is_array($body['inclusions'] ?? null) ? $body['inclusions'] : [],
        'exclusions' => is_array($body['exclusions'] ?? null) ? $body['exclusions'] : [],
        'flights' => is_array($body['flights'] ?? null) ? $body['flights'] : [],
        'cancellationPolicy' => is_array($body['cancellationPolicy'] ?? null) ? $body['cancellationPolicy'] : [],
        'paymentTerms' => (string) ($body['paymentTerms'] ?? ''),
        'termsNotes' => is_array($body['termsNotes'] ?? null) ? $body['termsNotes'] : [],
        'specialCategories' => is_array($body['specialCategories'] ?? null) ? $body['specialCategories'] : [],
        'rawText' => (string) ($body['rawText'] ?? ''),
    ];

    $daysCount = (int) ($body['daysCount'] ?? count($extra['days']));
    if ($daysCount < 1 && count($extra['days']) > 0) {
        $daysCount = count($extra['days']);
    }

    return [
        'title' => trim((string) ($body['title'] ?? '')),
        'destination_name' => trim((string) ($body['destinationName'] ?? '')),
        'destination_slug' => slugify((string) ($body['destinationSlug'] ?? '')),
        'category' => $category,
        'theme' => trim((string) ($body['theme'] ?? '')),
        'nights' => max(0, (int) ($body['nights'] ?? 0)),
        'days_count' => max(1, $daysCount),
        'travel_dates' => trim((string) ($body['travelDates'] ?? '')),
        'guests_summary' => trim((string) ($body['guestsSummary'] ?? '')),
        'rooms_summary' => trim((string) ($body['roomsSummary'] ?? '')),
        'meal_plan' => trim((string) ($body['mealPlan'] ?? '')),
        'hotel_category' => trim((string) ($body['hotelCategory'] ?? '')),
        'cover_image' => trim((string) ($body['coverImage'] ?? '/images/domestic-kashmir.webp')) ?: '/images/domestic-kashmir.webp',
        'visibility' => $visibility,
        'price_mode' => $priceMode,
        'price_display' => trim((string) ($body['priceDisplay'] ?? '')),
        'summary' => trim((string) ($body['summary'] ?? '')),
        'data_json' => json_encode($extra, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        'is_published' => !isset($body['isPublished']) || $body['isPublished'] ? 1 : 0,
    ];
}

if ($method === 'GET') {
    $pdo = getDb();

    if (!empty($_GET['health'])) {
        $count = (int) $pdo->query('SELECT COUNT(*) FROM itineraries')->fetchColumn();
        sendJson(['ok' => true, 'mode' => 'cpanel-php-mysql', 'totalItineraries' => $count]);
    }

    if (!empty($_GET['slug'])) {
        $slug = trim((string) $_GET['slug']);
        $isAdmin = isAdminAuthenticated();
        if ($isAdmin) {
            $stmt = $pdo->prepare('SELECT * FROM itineraries WHERE slug = ? LIMIT 1');
            $stmt->execute([$slug]);
        } else {
            $stmt = $pdo->prepare('SELECT * FROM itineraries WHERE slug = ? AND is_published = 1 LIMIT 1');
            $stmt->execute([$slug]);
        }
        $row = $stmt->fetch();
        if (!$row) {
            sendJson(['error' => 'Itinerary not found.'], 404);
        }
        sendJson(['item' => hydrateRow($row)]);
    }

    $scope = $_GET['scope'] ?? 'public';
    if ($scope === 'admin') {
        requireAdmin();
        $stmt = $pdo->query('SELECT * FROM itineraries ORDER BY updated_at DESC, id DESC');
        $items = array_map('hydrateRow', $stmt->fetchAll());
        sendJson(['items' => $items, 'mode' => 'cpanel-php-mysql']);
    }

    $where = ["visibility = 'public'", 'is_published = 1'];
    $params = [];

    if (!empty($_GET['category'])) {
        $where[] = 'category = ?';
        $params[] = trim((string) $_GET['category']);
    }
    if (!empty($_GET['destination_slug'])) {
        $where[] = 'destination_slug = ?';
        $params[] = trim((string) $_GET['destination_slug']);
    }

    $sql = 'SELECT * FROM itineraries WHERE ' . implode(' AND ', $where) . ' ORDER BY updated_at DESC, id DESC';
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $items = array_map('hydrateRow', $stmt->fetchAll());
    sendJson(['items' => $items, 'mode' => 'cpanel-php-mysql']);
}

if ($method === 'POST') {
    requireAdmin();
    $pdo = getDb();
    $body = readJsonInput();
    $cols = buildPayloadColumns($body);

    if ($cols['title'] === '' || $cols['destination_name'] === '') {
        sendJson(['error' => 'Title and Destination Name are required.'], 400);
    }

    $desiredSlug = trim((string) ($body['slug'] ?? '')) ?: ($cols['destination_name'] . '-' . $cols['title']);
    $slug = ensureUniqueSlug($pdo, $desiredSlug);

    $sql = 'INSERT INTO itineraries (
        slug, title, destination_name, destination_slug, category, theme,
        nights, days_count, travel_dates, guests_summary, rooms_summary,
        meal_plan, hotel_category, cover_image, visibility, price_mode,
        price_display, summary, data_json, is_published
    ) VALUES (
        :slug, :title, :destination_name, :destination_slug, :category, :theme,
        :nights, :days_count, :travel_dates, :guests_summary, :rooms_summary,
        :meal_plan, :hotel_category, :cover_image, :visibility, :price_mode,
        :price_display, :summary, :data_json, :is_published
    )';
    $stmt = $pdo->prepare($sql);
    $stmt->execute(array_merge(['slug' => $slug], $cols));

    $id = (int) $pdo->lastInsertId();
    $getStmt = $pdo->prepare('SELECT * FROM itineraries WHERE id = ? LIMIT 1');
    $getStmt->execute([$id]);
    sendJson(['item' => hydrateRow($getStmt->fetch())], 201);
}

if ($method === 'PUT') {
    requireAdmin();
    $pdo = getDb();
    $body = readJsonInput();
    $id = (int) ($body['id'] ?? 0);
    if ($id <= 0) {
        sendJson(['error' => 'Valid itinerary id is required for update.'], 400);
    }

    $cols = buildPayloadColumns($body);
    if ($cols['title'] === '' || $cols['destination_name'] === '') {
        sendJson(['error' => 'Title and Destination Name are required.'], 400);
    }

    $desiredSlug = trim((string) ($body['slug'] ?? '')) ?: $cols['title'];
    $slug = ensureUniqueSlug($pdo, $desiredSlug, $id);

    $sql = 'UPDATE itineraries SET
        slug = :slug,
        title = :title,
        destination_name = :destination_name,
        destination_slug = :destination_slug,
        category = :category,
        theme = :theme,
        nights = :nights,
        days_count = :days_count,
        travel_dates = :travel_dates,
        guests_summary = :guests_summary,
        rooms_summary = :rooms_summary,
        meal_plan = :meal_plan,
        hotel_category = :hotel_category,
        cover_image = :cover_image,
        visibility = :visibility,
        price_mode = :price_mode,
        price_display = :price_display,
        summary = :summary,
        data_json = :data_json,
        is_published = :is_published
    WHERE id = :id';
    $stmt = $pdo->prepare($sql);
    $stmt->execute(array_merge(['id' => $id, 'slug' => $slug], $cols));

    $getStmt = $pdo->prepare('SELECT * FROM itineraries WHERE id = ? LIMIT 1');
    $getStmt->execute([$id]);
    $updated = $getStmt->fetch();
    if (!$updated) {
        sendJson(['error' => 'Itinerary not found.'], 404);
    }
    sendJson(['item' => hydrateRow($updated)]);
}

if ($method === 'DELETE') {
    requireAdmin();
    $pdo = getDb();
    $id = (int) ($_GET['id'] ?? 0);
    if ($id <= 0) {
        sendJson(['error' => 'Valid id parameter is required.'], 400);
    }
    $stmt = $pdo->prepare('DELETE FROM itineraries WHERE id = ?');
    $stmt->execute([$id]);
    sendJson(['deleted' => true, 'id' => $id]);
}

sendJson(['error' => 'Method not allowed.'], 405);
