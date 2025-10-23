export const grouped_user_permissions = {
	user: {
		values: [
			['list', 'See Users List'],
			['add', 'Add New User'],
			['delete', 'Delete Account'],
			['suspend', 'Suspend Account']
		],
		description: 'Manage Users'
	},
	customer: {
		values: [
			['list', 'See Customers List'],
			['add', 'Add New'],
			['update_status', 'Update Customer Status']
		],
		description: 'Manage Customers'
	}
} as const;

export const user_permissions = Object.entries(grouped_user_permissions) //
	.flatMap(([key, { values }]) => values.map((value) => <UserPermission>`${key}_${value[0]}`));
