import { authority } from '~app/user/utils.server';

export function load() {
	authority('customer_list');
	return {};
}
