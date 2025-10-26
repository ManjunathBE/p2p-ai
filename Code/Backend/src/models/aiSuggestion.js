class AISuggestionModel {
    async logSuggestion(suggestionData) {
      const query = `
        INSERT INTO ai_suggestions 
        (source_id, source_type, field_name, suggested_value, confidence_score, rationale, ai_model_version)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *;
      `;
      
      return await db.query(query, [
        suggestionData.sourceId,
        suggestionData.sourceType,
        suggestionData.fieldName,
        JSON.stringify(suggestionData.suggestedValue),
        suggestionData.confidenceScore,
        suggestionData.rationale,
        suggestionData.modelVersion
      ]);
    }
    
    async getPRClusters(filters) {
      const query = `
        SELECT * FROM pr_clusters 
        WHERE cluster_type = $1 
        AND created_at > NOW() - INTERVAL '1 hour'
        ORDER BY similarity_score DESC;
      `;
      
      return await db.query(query, [filters.clusterType]);
    }
  }