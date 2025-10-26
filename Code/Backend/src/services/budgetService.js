class BudgetService {
    async checkBudgetAvailability(prData) {
      const { department_id, category_id, total_amount, currency_id } = prData;
      
      // Find applicable budgets
      const budgets = await this.findApplicableBudgets({
        department_id,
        category_id,
        currency_id
      });
      
      const results = [];
      for (const budget of budgets) {
        const available = budget.total_amount - budget.consumed_amount;
        const isSufficient = available >= total_amount;
        
        results.push({
          budget_id: budget.id,
          budget_name: budget.name,
          total_amount: budget.total_amount,
          consumed_amount: budget.consumed_amount,
          available_amount: available,
          is_sufficient: isSufficient,
          utilization_percentage: (budget.consumed_amount / budget.total_amount) * 100
        });
      }
      
      return results;
    }
    
    async reserveBudget(budgetId, amount, prId) {
      const query = `
        UPDATE budgets 
        SET consumed_amount = consumed_amount + $1
        WHERE id = $2 AND (total_amount - consumed_amount) >= $1
        RETURNING *;
      `;
      
      const result = await db.query(query, [amount, budgetId]);
      
      if (result.rows.length > 0) {
        // Log the consumption
        await this.logBudgetConsumption({
          budget_id: budgetId,
          pr_id: prId,
          amount: amount,
          transaction_type: 'PR_RESERVATION'
        });
        
        return true;
      }
      
      return false;
    }
    
    async getBudgetPredictions(departmentId, categoryId) {
      const historicalData = await this.getHistoricalConsumption({
        department_id: departmentId,
        category_id: categoryId
      });
      
      // Use AI to predict future consumption
      return await this.aiService.predictBudgetTrends(historicalData);
    }
  }