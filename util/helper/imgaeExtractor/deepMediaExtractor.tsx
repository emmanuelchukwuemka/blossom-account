export const deepMediaExtractor = (data) => {
    const results = {
        images: [],
        videos: [],
        allMedia: [],
        mediaWithContext: []
    };

    if (!data) return results;

    const processValue = (value, path = '', context = {}) => {
        // Handle null/undefined
        if (value == null) return;

        // Handle strings that might be URLs
        if (typeof value === 'string') {
            const lowerValue = value.toLowerCase();
            const isImage = ['.jpg', '.jpeg', '.png', '.webp', '.gif'].some(ext => lowerValue.includes(ext));
            const isVideo = ['.mp4', '.mov', '.avi', '.webm'].some(ext => lowerValue.includes(ext));

            if (isImage || isVideo) {
                const mediaType = isImage ? 'image' : 'video';
                results[`${mediaType}s`].push(value);
                results.allMedia.push(value);
                results.mediaWithContext.push({
                    type: mediaType,
                    url: value,
                    path,
                    context: { ...context }
                });
            }
            return;
        }

        // Handle arrays
        if (Array.isArray(value)) {
            value.forEach((item, index) =>
                processValue(item, `${path}[${index}]`, context)
            );
            return;
        }

        // Handle objects
        if (typeof value === 'object') {
            // Special handling for known media structures
            if (value.url && value.type) {
                const mediaType = value.type.toLowerCase();
                if (mediaType === 'image' || mediaType === 'video') {
                    results[`${mediaType}s`].push(value.url);
                    results.allMedia.push(value.url);
                    results.mediaWithContext.push({
                        type: mediaType,
                        url: value.url,
                        path,
                        context: { ...context, ...value }
                    });
                }
                return;
            }

            // Recursively process object properties
            Object.entries(value).forEach(([key, val]) => {
                const newPath = path ? `${path}.${key}` : key;
                processValue(val, newPath, { ...context, [key]: key });
            });
        }
    };

    processValue(data);
    return results;
};