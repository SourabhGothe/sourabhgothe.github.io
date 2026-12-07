/* Learn — catalog. Add a topic here and it appears on the landing page.
   status: 'ready' (page exists) | 'soon' (planned). q = number of quiz questions on the page. */
window.LEARN_CATALOG = [
  { id:'maths', title:'Maths for ML', icon:'∑', blurb:'The small set of maths that ML actually uses.', topics:[
    {id:'linalg', title:'Linear algebra: vectors, matrices, SVD', status:'soon', tags:['dot product','norms','eigen','svd','pca']},
    {id:'calculus', title:'Calculus & gradients', status:'soon', tags:['chain rule','sigmoid','softmax','cross-entropy gradient']},
    {id:'probability', title:'Probability, Bayes, MLE / MAP', status:'soon', tags:['bayes','likelihood','prior','distributions']},
    {id:'stats', title:'Statistics & A/B testing', status:'soon', tags:['p-value','confidence interval','power','hypothesis test']},
  ]},
  { id:'mlfund', title:'ML fundamentals', icon:'◎', blurb:'Models, generalisation, and the traps around them.', topics:[
    {id:'regression', title:'Linear & logistic regression', status:'soon', tags:['normal equation','log-odds','bce']},
    {id:'gd', title:'Gradient descent', status:'soon', tags:['learning rate','sgd','convergence']},
    {id:'biasvar', title:'Bias–variance, regularisation, validation', status:'soon', tags:['overfitting','l1','l2','cross-validation','leakage']},
    {id:'trees', title:'Trees, random forests, boosting', status:'soon', tags:['gini','xgboost','bagging']},
    {id:'classic', title:'SVM, kNN, Naive Bayes', status:'soon', tags:['margin','kernel','distance']},
    {id:'unsup', title:'Clustering, PCA, anomaly detection', status:'soon', tags:['k-means','gmm','pca','isolation forest']},
  ]},
  { id:'eval', title:'Evaluation & metrics', icon:'◐', blurb:'How to tell whether a model is any good — and for whom.', topics:[
    {id:'metrics', title:'Classification metrics: precision, recall, ROC & PR', status:'ready', href:'ml/metrics.html', q:12,
      tags:['precision','recall','f1','roc','auc','pr-auc','threshold','confusion matrix','imbalance','macro','micro','calibration','cost']},
    {id:'ranking', title:'Ranking metrics: NDCG, MAP, MRR', status:'soon', tags:['recsys','search','ndcg']},
    {id:'calibration', title:'Calibration', status:'soon', tags:['platt','isotonic','brier','reliability']},
    {id:'online', title:'Online evaluation & experiments', status:'soon', tags:['a/b','guardrails','novelty']},
  ]},
  { id:'dl', title:'Deep learning', icon:'⧉', blurb:'From backprop to transformers.', topics:[
    {id:'dl', title:'Training nets: backprop, optimisers, init, norm, dropout, CNN, bandits', status:'ready', href:'ml/deep-learning.html', q:12, tags:['adam','adamw','momentum','warmup','he init','batchnorm','layernorm','dropout','convolution','lstm','vanishing gradients','bandit','rl']},
    {id:'transformers', title:'Transformers in depth: attention, RoPE, KV cache, GQA, FlashAttention, MoE, decoding', status:'ready', href:'ml/transformers.html', q:10, tags:['self-attention','positional','kv cache','rope','gqa','mqa','flashattention','moe','top-p','temperature','speculative decoding','swiglu','rmsnorm']},
    {id:'embeddings', title:'Embeddings & similarity', status:'soon', tags:['cosine','contrastive','ann']},
  ]},
  { id:'genai', title:'GenAI & LLMs', icon:'✦', blurb:'Building real products on top of LLMs.', topics:[
    {id:'llmtrain', title:'Pretraining, SFT, RLHF, DPO', status:'ready', href:'genai/llm-training.html', q:12, tags:['alignment','reward model']},
    {id:'finetune', title:'RAG, fine-tuning, LoRA & serving', status:'ready', href:'genai/rag-finetune.html', q:12, tags:['rag','chunking','retrieval','rerank','hybrid search','lora','qlora','peft','vllm','quantization','int8','batching','kv cache']},
    {id:'agents', title:'Agents {id:'agents', title:'Agents & tool calling', status:'soon', tags:['react','memory','planning']} tool calling: the loop, workflows, context, prompts, eval, injection, MCP', status:'ready', href:'genai/agents.html', q:12, tags:['react','memory','planning','tool calling','function calling','prompt injection','guardrails','llm-as-judge','pass^k','mcp','prompt engineering']},
    {id:'llmeval', title:'LLM evaluation & guardrails', status:'soon', tags:['llm-as-judge','hallucination','safety']},
  ]},
  { id:'design', title:'ML system design', icon:'▦', blurb:'A repeatable way to design ML systems out loud.', topics:[
    {id:'template', title:'The 8-step design script + LLM platform blocks + GenOS + a worked answer', status:'ready', href:'design/template.html', q:10, tags:['requirements','metrics','data','serving']},
    {id:'cases', title:'Worked case studies', status:'soon', tags:['assistant','document understanding','categorisation']},
  ]},
  { id:'dsa', title:'DSA patterns (C++)', icon:'{ }', blurb:'Patterns, not problems: recognise, then apply.', topics:[
    {id:'hashing', title:'Hashing & counting', status:'soon', tags:['unordered_map','prefix sum']},
    {id:'stack', title:'Stacks & monotonic stacks', status:'soon', tags:['next greater','parsing']},
    {id:'graphs', title:'Grids: BFS / DFS and the 5 patterns', status:'ready', href:'dsa/grids.html', q:10, tags:['islands','multi-source bfs']},
    {id:'topo', title:'Topological sort: Kahn, DFS colours, cycles, levels', status:'ready', href:'dsa/topo.html', q:10, tags:['kahn','dag','in-degree','cycle','critical path','prerequisites']},
    {id:'dp', title:'Dynamic programming: recipe + 8 shapes', status:'ready', href:'dsa/dp.html', q:14, tags:['memo','tabulation','knapsack']},
    {id:'heaps', title:'Heaps, streams & DP-2 (subsequence, backwards)', status:'ready', href:'dsa/heaps.html', q:10, tags:['priority_queue','top-k','two heaps','percentile','k-way merge','lis','backwards dp']},
    {id:'intervals', title:'Intervals & binary search on answer', status:'soon', tags:['merge','sweep']},
    {id:'complexity', title:'Complexity & amortized analysis', status:'soon', tags:['big-o','amortized']},
  ]},
];
