import { FormSelect } from 'react-bootstrap';

const LanguageSelectorDropdownUI = ({ items, value, onChange }) => {
	if (!items) return null;
	return (
		<FormSelect value={value} onChange={onChange}>
			{items.map((item) => (
				<option key={item.key} value={item.key}>
					{item.value}
				</option>
			))}
		</FormSelect>
	);
};

export default LanguageSelectorDropdownUI;
