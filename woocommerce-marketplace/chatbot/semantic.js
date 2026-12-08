// Dense-retrieval helpers. Vectors are L2-normalised, so cosine similarity is a
// dot product. Kept free of any model dependency so the maths is testable and
// runs identically at build time (Node) and in the browser.

export function sectionTitle(row) {
  return [...new Set([row.title, ...(row.parents || []), row.heading].filter(Boolean))].join(' > ');
}

export function cosineRank(query, matrix) {
  return matrix
    .map((vector, id) => {
      let score = 0;
      for (let i = 0; i < query.length; i++) score += query[i] * vector[i];
      return { id, score };
    })
    .sort((a, b) => b.score - a.score);
}

// Store each vector as int8 with a per-vector scale (max abs / 127). Round-trip
// error is at most scale/2 per component, well under 1/127 for a unit vector.
export function quantizeInt8(vector) {
  let max = 0;
  for (const x of vector) max = Math.max(max, Math.abs(x));
  const scale = max / 127 || 1;
  const data = Int8Array.from(vector, x => Math.max(-127, Math.min(127, Math.round(x / scale))));
  return { data, scale };
}

export function dequantizeInt8(data, scale) {
  return Array.from(data, x => x * scale);
}

// Binary layout for the shipped dense index: count float32 per-row scales,
// followed by count*dim int8 components. Shared by the build and the browser.
export function encodeEmbeddings(vectors, dim) {
  const n = vectors.length;
  const scales = new Float32Array(n);
  const data = new Int8Array(n * dim);
  vectors.forEach((vector, i) => {
    const { data: quantized, scale } = quantizeInt8(vector);
    scales[i] = scale;
    data.set(quantized, i * dim);
  });
  const bytes = new Uint8Array(n * 4 + n * dim);
  bytes.set(new Uint8Array(scales.buffer), 0);
  bytes.set(new Uint8Array(data.buffer), n * 4);
  return bytes;
}

export function decodeEmbeddings(buffer, count, dim) {
  const scales = new Float32Array(buffer, 0, count);
  const data = new Int8Array(buffer, count * 4, count * dim);
  const vectors = [];
  for (let i = 0; i < count; i++) vectors.push(dequantizeInt8(data.subarray(i * dim, (i + 1) * dim), scales[i]));
  return vectors;
}
