import fitz
import requests
import json

class TRLAnalyzerOllama:
    """TRL Analyzer using local Ollama LLM"""
    
    def __init__(self, model="llama3"):
        self.model = model
        self.base_url = "http://localhost:11434/api/generate"
        
    def extract_text(self, pdf_path):
        doc = fitz.open(pdf_path)
        text = ""
        for page in doc:
            text += page.get_text()
        doc.close()
        return text
    
    def analyze(self, pdf_path):
        text = self.extract_text(pdf_path)
        
        # Use key sections (beginning, middle, end)
        if len(text) > 10000:
            text = text[:4000] + "\n\n[...]\n\n" + text[len(text)//2-2000:len(text)//2+2000] + "\n\n[...]\n\n" + text[-4000:]
        
        prompt = f"""You are a TRL (Technology Readiness Level) expert.

IMPORTANT TRL SCALE:
- TRL 1-3: Research/Concept stage (theoretical, experiments, proof of concept)
- TRL 4-6: Development stage (prototypes, testing)
- TRL 7-8: Pre-production (field testing, qualification)
- TRL 9: FULLY COMMERCIAL - Products sold to customers, manufacturing at scale, revenue generating

KEY QUESTION: Is this technology/product already being SOLD to CUSTOMERS in the MARKET?

If YES (products in market, customers buying, manufacturing happening) = TRL 9
If being field tested with real users = TRL 7-8
If prototype stage = TRL 4-6
If research/concept = TRL 1-3

DOCUMENT TO ANALYZE:
{text}

Based on this document, answer:
1. Is this a commercial product being sold to customers? (yes/no)
2. What is the TRL level? (1-9)
3. List 3 key pieces of evidence

Respond in JSON format:
{{"is_commercial": true/false, "trl_level": X, "evidence": ["...", "...", "..."], "reasoning": "..."}}
"""
        
        try:
            response = requests.post(
                self.base_url,
                json={
                    "model": self.model,
                    "prompt": prompt,
                    "stream": False
                },
                timeout=120
            )
            
            result_text = response.json()['response']
            
            # Extract JSON from response
            json_match = re.search(r'\{.*\}', result_text, re.DOTALL)
            if json_match:
                return json.loads(json_match.group())
            else:
                return {"error": "Could not parse response", "raw": result_text}
                
        except Exception as e:
            return {"error": str(e)}
    
    def print_report(self, pdf_path):
        print(f"\n🔍 Analyzing with Ollama ({self.model})...")
        result = self.analyze(pdf_path)
        
        if 'error' in result:
            print(f"❌ Error: {result['error']}")
            return result
        
        print("\n" + "="*60)
        print("         TRL ANALYSIS REPORT (LLM)")
        print("="*60)
        print(f"\n  🎯 TRL Level: {result.get('trl_level', 'Unknown')}/9")
        print(f"  🏭 Commercial Product: {'Yes' if result.get('is_commercial') else 'No'}")
        
        print("\n  📋 Evidence:")
        for i, e in enumerate(result.get('evidence', []), 1):
            print(f"     {i}. {e}")
        
        print(f"\n  💭 Reasoning: {result.get('reasoning', 'N/A')}")
        print("="*60)
        
        return result

# Install Ollama first: https://ollama.ai
# Then run: ollama pull llama3
# Usage:
# analyzer = TRLAnalyzerOllama()
# analyzer.print_report("ola.pdf")