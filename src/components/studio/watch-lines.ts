// Unity watchline mesh paths in canvas_watch space (y up, z away from camera).
// The changes in depth at the bends are visible when the camera tilts.
const traces = [
	[
		[-406.0, 197.0, -28.0],
		[-435.038, 209.123, -25.946],
		[-439.012, 210.753, -27.578],
		[-465.789, 221.501, -54.19],
		[-469.763, 223.131, -55.823],
		[-518.738, 243.578, -52.358],
	],
	[
		[-453.0, 51.0, -36.0],
		[-492.362, 52.387, -33.399],
		[-497.703, 52.594, -34.959],
		[-533.339, 54.13, -61.102],
		[-538.681, 54.337, -62.661],
		[-605.067, 56.676, -58.275],
	],
	[
		[-460.7, -90.7, -33.8],
		[-493.371, -93.459, -31.689],
		[-497.826, -93.801, -33.313],
		[-527.721, -95.823, -59.877],
		[-532.176, -96.165, -61.501],
		[-587.278, -100.818, -57.941],
	],
	[
		[-408.0, -249.0, -35.0],
		[-438.8, -251.601, -33.01],
		[-443.007, -251.922, -34.65],
		[-471.297, -253.808, -61.317],
		[-475.504, -254.13, -62.958],
		[-527.451, -258.516, -59.601],
	],
	[
		[-213.2, -407.5, -37.6],
		[-265.512, -408.231, -37.6],
		[-272.445, -408.305, -39.509],
		[-317.334, -408.587, -67.944],
		[-324.267, -408.661, -69.853],
		[-412.495, -409.894, -69.853],
	],
	[
		[403.0, 177.0, -38.0],
		[437.204, 198.663, -40.092],
		[441.608, 201.555, -42.274],
		[469.023, 220.453, -72.441],
		[473.427, 223.345, -74.622],
		[531.115, 259.881, -78.15],
	],
];

export const lines: { width: number; transform: string }[][] = traces.map(
	(points, branch) => {
		// The desktop HUD masks each end behind its socket. Trim the straight
		// runs to meet the rim and the corresponding translucent key.
		const path = points.slice();
		const cut = (i: number, j: number, f: number) =>
			path[i].map((v, k) => v + (path[j][k] - v) * f);
		path[0] = cut(0, 1, [0.89, 0.73, 0.46, 0.73, 0.11, 0.98][branch]);
		path[5] = cut(5, 4, [0.53, 0.65, 0.47, 0.4, 0.74, 0.2][branch]);
		const [a, b] = path;
		const angle = Math.atan2(a[1] - b[1], b[0] - a[0]);
		const nx = -Math.sin(angle);
		const ny = Math.cos(angle);
		return path.slice(1).map(([x, y, z], i) => {
			const [px, py, pz] = path[i];
			const width = Math.hypot(x - px, y - py, z - pz);
			// Orient each ribbon along its 3D tangent. The same transverse axis
			// at each joint makes all the parallel copper tracks meet.
			const matrix = [
				(x - px) / width,
				(py - y) / width,
				(pz - z) / width,
				0,
				nx,
				ny,
				0,
				0,
				0,
				0,
				1,
				0,
				px,
				-py,
				-pz,
				1,
			];
			return {
				width: width + 0.5,
				transform: "matrix3d(" + matrix.join(",") + ")",
			};
		});
	},
);
