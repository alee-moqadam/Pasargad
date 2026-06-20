# Project Graph Skill

Goal:
Understand the complete project architecture.

Workflow:

1. Scan repository.
2. Identify:
   - Pages
   - Components
   - Hooks
   - Context Providers
   - Services
   - API Layers
   - Routes
   - Assets
   - Styles
   - Config Files

3. Build dependency map.

4. Detect:
   - Duplicate components
   - Dead code
   - Unused assets
   - Unused imports
   - Large components (>300 lines)
   - Circular dependencies
   - Route complexity

5. Generate:
   - Architecture summary
   - Mermaid graph
   - Optimization report

Output Format:
1. Architecture Summary
2. Dependency Map
3. Mermaid Graph
4. Problems Found
5. Optimization Suggestions

Rules:
- Never modify files automatically.
- Never guess.
- Always inspect code first.
