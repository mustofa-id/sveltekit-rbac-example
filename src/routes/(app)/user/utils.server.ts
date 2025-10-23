import { getRequestEvent } from '$app/server';
import { error, redirect } from '@sveltejs/kit';

/**
 * Validate user permissions. Permissions params are using OR operator.
 */
export function authority(...some_allowed_permissions: UserPermission[]) {
	const { locals, route } = getRequestEvent();

	// if `route.id` is null, it means 404, we don't handle it here.
	if (!locals.user && route.id != '/(public)/login') {
		redirect(303, '/login');
	}

	const user_permissions = locals.user?.permissions || [];
	if (!some_allowed_permissions.some((r) => user_permissions.includes(r))) {
		const allowed = some_allowed_permissions.join(', ');
		error(403, 'Access denied. \nRequired Permissions: [' + allowed + ']');
	}
}
