export default function LoadingBox({
	loading,
	label = '',
	children,
	wrapperStyle = {},
	loaderStyle = {},
	labelStyle = {},
	wrapperClass = '',
	loaderClass = '',
	labelClass = '',
}) {
	return (
		<div style={wrapperStyle} className={wrapperClass}>
			{loading ? (
				<div style={loaderStyle} className={loaderClass}>
					<div className="loader"></div>
					{label && (
						<span style={labelStyle} className={labelClass}>
							{label}
						</span>
					)}
				</div>
			) : (
				children
			)}
		</div>
	);
}
