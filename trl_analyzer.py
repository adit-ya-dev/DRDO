import fitz
import json
import numpy as np
from dataclasses import dataclass, asdict
from typing import List, Dict, Optional, Tuple
from sentence_transformers import SentenceTransformer, util
import re
from collections import defaultdict

# ============================================================
# PART 1: STRUCTURED PROFILE DEFINITION
# ============================================================

@dataclass
class TechnologyProfile:
    """Structured representation of a technology/product"""
    
    # Basic Info
    name: str = ""
    domain: str = ""  # automotive, software, biotech, etc.
    description: str = ""
    
    # Development Stage Indicators
    stage: str = ""  # concept, development, testing, production, commercial
    
    # Technical Maturity
    has_theoretical_basis: bool = False
    has_proof_of_concept: bool = False
    has_prototype: bool = False
    has_working_system: bool = False
    has_tested_system: bool = False
    has_validated_system: bool = False
    has_deployed_system: bool = False
    
    # Testing & Validation
    testing_environment: str = ""  # lab, simulated, relevant, operational
    testing_completed: List[str] = None
    certifications: List[str] = None
    
    # Production & Market
    manufacturing_exists: bool = False
    manufacturing_scale: str = ""  # none, pilot, small, mass
    in_market: bool = False
    has_customers: bool = False
    customer_count: str = ""  # none, few, many, mass market
    revenue_generating: bool = False
    
    # Operational
    years_in_operation: int = 0
    deployment_scale: str = ""  # none, limited, regional, national, global
    
    # Evidence
    key_evidence: List[str] = None
    
    def __post_init__(self):
        if self.testing_completed is None:
            self.testing_completed = []
        if self.certifications is None:
            self.certifications = []
        if self.key_evidence is None:
            self.key_evidence = []


# ============================================================
# PART 2: REFERENCE DATABASE (Known TRL Examples)
# ============================================================

class TRLReferenceDatabase:
    """Database of reference examples for each TRL level"""
    
    def __init__(self):
        self.references = self._create_references()
        
    def _create_references(self) -> Dict[int, List[TechnologyProfile]]:
        """Create reference profiles for each TRL level"""
        
        references = {
            # ============ TRL 1: Basic Research ============
            1: [
                TechnologyProfile(
                    name="Theoretical Battery Chemistry Research",
                    domain="energy",
                    description="Paper studying theoretical principles of new lithium-sulfur battery chemistry",
                    stage="concept",
                    has_theoretical_basis=True,
                    testing_environment="none",
                    manufacturing_exists=False,
                    in_market=False,
                    key_evidence=["theoretical analysis", "literature review", "hypothesis formulation"]
                ),
                TechnologyProfile(
                    name="Quantum Computing Algorithm Theory",
                    domain="computing",
                    description="Research paper on theoretical quantum algorithm for optimization",
                    stage="concept",
                    has_theoretical_basis=True,
                    testing_environment="none",
                    key_evidence=["mathematical proof", "theoretical framework", "basic principles"]
                ),
            ],
            
            # ============ TRL 2: Concept Formulated ============
            2: [
                TechnologyProfile(
                    name="Solar Road Concept",
                    domain="energy",
                    description="Feasibility study for solar panels embedded in roads",
                    stage="concept",
                    has_theoretical_basis=True,
                    has_proof_of_concept=False,
                    testing_environment="none",
                    key_evidence=["feasibility study", "concept design", "application identified"]
                ),
                TechnologyProfile(
                    name="AI Drug Discovery Concept",
                    domain="biotech",
                    description="Proposed AI system for drug molecule discovery",
                    stage="concept",
                    has_theoretical_basis=True,
                    key_evidence=["proposed method", "initial design", "potential applications"]
                ),
            ],
            
            # ============ TRL 3: Proof of Concept ============
            3: [
                TechnologyProfile(
                    name="Lab-scale Hydrogen Fuel Cell",
                    domain="energy",
                    description="Initial laboratory experiments demonstrating fuel cell concept",
                    stage="development",
                    has_theoretical_basis=True,
                    has_proof_of_concept=True,
                    testing_environment="lab",
                    testing_completed=["bench-top experiments"],
                    key_evidence=["laboratory demonstration", "proof of concept", "initial experiments"]
                ),
                TechnologyProfile(
                    name="ML Image Recognition Experiment",
                    domain="software",
                    description="Experimental validation of new image recognition algorithm",
                    stage="development",
                    has_theoretical_basis=True,
                    has_proof_of_concept=True,
                    testing_environment="lab",
                    key_evidence=["experimental validation", "accuracy demonstrated", "concept proven"]
                ),
            ],
            
            # ============ TRL 4: Lab Validation ============
            4: [
                TechnologyProfile(
                    name="Integrated Sensor System",
                    domain="electronics",
                    description="Multiple sensor components integrated and tested in laboratory",
                    stage="development",
                    has_theoretical_basis=True,
                    has_proof_of_concept=True,
                    has_prototype=True,
                    testing_environment="lab",
                    testing_completed=["component integration", "lab testing"],
                    key_evidence=["breadboard demonstration", "integrated components", "laboratory validation"]
                ),
            ],
            
            # ============ TRL 5: Relevant Environment ============
            5: [
                TechnologyProfile(
                    name="Drone Navigation System",
                    domain="aerospace",
                    description="Navigation system tested in simulated flight conditions",
                    stage="development",
                    has_theoretical_basis=True,
                    has_proof_of_concept=True,
                    has_prototype=True,
                    testing_environment="simulated",
                    testing_completed=["simulation testing", "relevant environment test"],
                    key_evidence=["simulated environment", "high-fidelity testing", "realistic conditions"]
                ),
            ],
            
            # ============ TRL 6: Prototype Demonstration ============
            6: [
                TechnologyProfile(
                    name="Electric Bus Prototype",
                    domain="automotive",
                    description="Full-scale electric bus prototype demonstrated on test track",
                    stage="testing",
                    has_theoretical_basis=True,
                    has_proof_of_concept=True,
                    has_prototype=True,
                    has_working_system=True,
                    testing_environment="relevant",
                    testing_completed=["prototype testing", "system demonstration"],
                    key_evidence=["prototype demonstrated", "engineering model", "system-level testing"]
                ),
            ],
            
            # ============ TRL 7: Operational Environment ============
            7: [
                TechnologyProfile(
                    name="Autonomous Shuttle Pilot",
                    domain="automotive",
                    description="Autonomous shuttle undergoing pilot testing with real passengers",
                    stage="testing",
                    has_theoretical_basis=True,
                    has_proof_of_concept=True,
                    has_prototype=True,
                    has_working_system=True,
                    has_tested_system=True,
                    testing_environment="operational",
                    testing_completed=["field testing", "pilot program", "user trials"],
                    key_evidence=["operational testing", "field demonstration", "real-world pilot"]
                ),
            ],
            
            # ============ TRL 8: System Qualified ============
            8: [
                TechnologyProfile(
                    name="Medical Device Pre-Launch",
                    domain="medical",
                    description="Medical device completed testing, awaiting regulatory approval",
                    stage="production",
                    has_theoretical_basis=True,
                    has_proof_of_concept=True,
                    has_prototype=True,
                    has_working_system=True,
                    has_tested_system=True,
                    has_validated_system=True,
                    testing_environment="operational",
                    testing_completed=["clinical trials", "regulatory testing"],
                    certifications=["pending FDA approval"],
                    manufacturing_exists=True,
                    manufacturing_scale="pilot",
                    key_evidence=["system qualified", "testing complete", "production ready"]
                ),
            ],
            
            # ============ TRL 9: Commercial Operation ============
            9: [
                TechnologyProfile(
                    name="Tesla Electric Vehicles",
                    domain="automotive",
                    description="Mass-produced electric vehicles sold globally to millions of customers",
                    stage="commercial",
                    has_theoretical_basis=True,
                    has_proof_of_concept=True,
                    has_prototype=True,
                    has_working_system=True,
                    has_tested_system=True,
                    has_validated_system=True,
                    has_deployed_system=True,
                    testing_environment="operational",
                    testing_completed=["all testing complete"],
                    certifications=["type approved", "safety certified"],
                    manufacturing_exists=True,
                    manufacturing_scale="mass",
                    in_market=True,
                    has_customers=True,
                    customer_count="mass market",
                    revenue_generating=True,
                    years_in_operation=10,
                    deployment_scale="global",
                    key_evidence=["millions sold", "global sales", "manufacturing plants", "revenue"]
                ),
                TechnologyProfile(
                    name="Ola Electric Scooter",
                    domain="automotive",
                    description="Electric scooters manufactured and sold across India",
                    stage="commercial",
                    has_theoretical_basis=True,
                    has_proof_of_concept=True,
                    has_prototype=True,
                    has_working_system=True,
                    has_tested_system=True,
                    has_validated_system=True,
                    has_deployed_system=True,
                    testing_environment="operational",
                    certifications=["type approved", "ARAI certified"],
                    manufacturing_exists=True,
                    manufacturing_scale="mass",
                    in_market=True,
                    has_customers=True,
                    customer_count="mass market",
                    revenue_generating=True,
                    years_in_operation=3,
                    deployment_scale="national",
                    key_evidence=["customers", "dealerships", "manufacturing plant", "sales", "delivery"]
                ),
                TechnologyProfile(
                    name="iPhone",
                    domain="electronics",
                    description="Smartphone manufactured and sold globally",
                    stage="commercial",
                    has_deployed_system=True,
                    manufacturing_exists=True,
                    manufacturing_scale="mass",
                    in_market=True,
                    has_customers=True,
                    customer_count="mass market",
                    revenue_generating=True,
                    years_in_operation=15,
                    deployment_scale="global",
                    key_evidence=["billions in revenue", "global sales", "retail stores"]
                ),
            ]
        }
        
        return references
    
    def get_all_references(self) -> List[Tuple[int, TechnologyProfile]]:
        """Get all references with their TRL levels"""
        all_refs = []
        for level, profiles in self.references.items():
            for profile in profiles:
                all_refs.append((level, profile))
        return all_refs


# ============================================================
# PART 3: PDF ANALYZER & PROFILE EXTRACTOR
# ============================================================

class ProfileExtractor:
    """Extract structured profile from PDF document"""
    
    def __init__(self):
        self.model = SentenceTransformer('all-MiniLM-L6-v2')
        
        # Patterns for information extraction
        self.patterns = {
            'stage_indicators': {
                'concept': ['theoretical', 'concept', 'proposed', 'feasibility', 'idea'],
                'development': ['developing', 'prototype', 'building', 'experiment', 'lab'],
                'testing': ['testing', 'validation', 'pilot', 'trial', 'demonstration'],
                'production': ['manufacturing', 'production', 'factory', 'assembly'],
                'commercial': ['selling', 'customers', 'market', 'revenue', 'sales', 'launched']
            },
            'testing_environment': {
                'none': ['theoretical', 'concept only'],
                'lab': ['laboratory', 'lab environment', 'bench-top', 'in-vitro'],
                'simulated': ['simulated', 'simulation', 'virtual', 'modeled'],
                'relevant': ['relevant environment', 'test track', 'controlled conditions'],
                'operational': ['real-world', 'field', 'operational', 'actual conditions', 'on-road']
            },
            'manufacturing_scale': {
                'none': [],
                'pilot': ['pilot production', 'small batch', 'pre-production'],
                'small': ['limited production', 'small scale'],
                'mass': ['mass production', 'large scale', 'factory', 'manufacturing plant', 'assembly line']
            },
            'customer_scale': {
                'none': [],
                'few': ['beta users', 'early adopters', 'pilot customers'],
                'many': ['thousands', 'growing customer base'],
                'mass market': ['millions', 'lakh', 'crore', 'mass market', 'nationwide', 'global customers']
            }
        }
    
    def extract_text_from_pdf(self, pdf_path: str) -> str:
        """Extract text from PDF"""
        doc = fitz.open(pdf_path)
        text = ""
        for page in doc:
            text += page.get_text() + "\n"
        doc.close()
        return text
    
    def summarize_document(self, text: str) -> str:
        """Create a summary of the document"""
        # Extract key sentences
        sentences = re.split(r'[.!?]+', text)
        sentences = [s.strip() for s in sentences if len(s.strip()) > 50]
        
        # Keywords that indicate important sentences
        important_keywords = [
            'launch', 'customer', 'sale', 'product', 'manufactur', 
            'develop', 'test', 'result', 'achieve', 'deliver',
            'prototype', 'production', 'market', 'revenue', 'growth'
        ]
        
        # Score sentences by importance
        scored_sentences = []
        for sent in sentences[:200]:  # Limit to first 200 sentences
            score = sum(1 for kw in important_keywords if kw in sent.lower())
            scored_sentences.append((score, sent))
        
        # Get top sentences
        scored_sentences.sort(reverse=True)
        top_sentences = [s[1] for s in scored_sentences[:15]]
        
        return " ".join(top_sentences)
    
    def detect_domain(self, text: str) -> str:
        """Detect technology domain"""
        text_lower = text.lower()
        
        domains = {
            'automotive': ['vehicle', 'car', 'scooter', 'bike', 'motor', 'ev', 'electric vehicle', 'automobile'],
            'software': ['software', 'app', 'application', 'algorithm', 'code', 'programming'],
            'energy': ['battery', 'solar', 'energy', 'power', 'renewable', 'fuel cell'],
            'biotech': ['drug', 'medical', 'pharmaceutical', 'biotech', 'therapy', 'clinical'],
            'electronics': ['chip', 'semiconductor', 'electronic', 'sensor', 'circuit'],
            'aerospace': ['aircraft', 'drone', 'satellite', 'space', 'aviation'],
        }
        
        scores = {}
        for domain, keywords in domains.items():
            scores[domain] = sum(text_lower.count(kw) for kw in keywords)
        
        if max(scores.values()) > 0:
            return max(scores, key=scores.get)
        return "general"
    
    def extract_evidence(self, text: str, patterns: List[str]) -> List[str]:
        """Extract text evidence matching patterns"""
        evidence = []
        text_lower = text.lower()
        
        for pattern in patterns:
            # Find sentences containing the pattern
            for match in re.finditer(pattern, text_lower):
                start = max(0, match.start() - 50)
                end = min(len(text), match.end() + 50)
                context = text[start:end].strip()
                evidence.append(context)
        
        return evidence[:5]  # Return top 5
    
    def detect_boolean_feature(self, text: str, positive_patterns: List[str], threshold: int = 2) -> bool:
        """Detect if a boolean feature is present"""
        text_lower = text.lower()
        count = sum(1 for p in positive_patterns if p in text_lower)
        return count >= threshold
    
    def detect_category(self, text: str, categories: Dict[str, List[str]]) -> str:
        """Detect which category text belongs to"""
        text_lower = text.lower()
        
        scores = {}
        for category, patterns in categories.items():
            scores[category] = sum(text_lower.count(p) for p in patterns)
        
        # Return category with highest score (if above 0)
        if max(scores.values()) > 0:
            return max(scores, key=scores.get)
        return list(categories.keys())[0]  # Default to first
    
    def extract_numbers(self, text: str) -> Dict:
        """Extract numerical information"""
        numbers = {
            'customers': 0,
            'units_sold': 0,
            'years': 0,
            'locations': 0
        }
        
        # Customer/unit patterns
        patterns = [
            (r'(\d+[\d,]*)\s*(lakh|million)\s*(customers?|users?|sold|units?)', 'customers', 100000),
            (r'(\d+[\d,]*)\s*(crore|billion)\s*(customers?|users?)', 'customers', 10000000),
            (r'(\d+[\d,]*)\s*(customers?|users?)', 'customers', 1),
            (r'(\d+[\d,]*)\s*(units?\s+)?(sold|delivered)', 'units_sold', 1),
            (r'(\d+)\s*years?\s*(of\s+)?(operation|experience)', 'years', 1),
            (r'(\d+)\s*(cities|countries|locations|stores|dealerships)', 'locations', 1),
        ]
        
        text_lower = text.lower()
        for pattern, key, multiplier in patterns:
            matches = re.findall(pattern, text_lower)
            for match in matches:
                try:
                    num = int(match[0].replace(',', ''))
                    numbers[key] = max(numbers[key], num * multiplier)
                except:
                    pass
        
        return numbers
    
    def extract_profile(self, pdf_path: str) -> TechnologyProfile:
        """Extract complete profile from PDF"""
        
        print("📄 Extracting text from PDF...")
        text = self.extract_text_from_pdf(pdf_path)
        
        print("📝 Summarizing document...")
        summary = self.summarize_document(text)
        
        print("🔍 Extracting features...")
        text_lower = text.lower()
        
        # Detect domain
        domain = self.detect_domain(text)
        
        # Detect stage
        stage = self.detect_category(text, self.patterns['stage_indicators'])
        
        # Detect testing environment
        testing_env = self.detect_category(text, self.patterns['testing_environment'])
        
        # Detect manufacturing scale
        mfg_scale = self.detect_category(text, self.patterns['manufacturing_scale'])
        
        # Detect customer scale
        customer_scale = self.detect_category(text, self.patterns['customer_scale'])
        
        # Extract numbers
        numbers = self.extract_numbers(text)
        
        # Determine years in operation
        years = numbers.get('years', 0)
        if years == 0:
            # Try to find founding year
            year_match = re.search(r'(founded|established|since|launched)\s*(in\s*)?(20\d{2}|19\d{2})', text_lower)
            if year_match:
                try:
                    founded_year = int(year_match.group(3))
                    years = 2024 - founded_year
                except:
                    pass
        
        # Create profile
        profile = TechnologyProfile(
            name=pdf_path.split('/')[-1].replace('.pdf', ''),
            domain=domain,
            description=summary[:500],
            stage=stage,
            
            # Technical maturity
            has_theoretical_basis=True,  # Assume true if document exists
            has_proof_of_concept=self.detect_boolean_feature(text, 
                ['proof of concept', 'demonstrated', 'validated', 'proven', 'works']),
            has_prototype=self.detect_boolean_feature(text,
                ['prototype', 'working model', 'demo unit', 'engineering sample']),
            has_working_system=self.detect_boolean_feature(text,
                ['system works', 'functional', 'operational system', 'complete system']),
            has_tested_system=self.detect_boolean_feature(text,
                ['tested', 'validation complete', 'verified', 'qualified']),
            has_validated_system=self.detect_boolean_feature(text,
                ['certified', 'approved', 'homologated', 'regulatory approval']),
            has_deployed_system=self.detect_boolean_feature(text,
                ['deployed', 'in operation', 'launched', 'in market', 'selling']),
            
            # Testing
            testing_environment=testing_env,
            testing_completed=self.extract_evidence(text, 
                ['tested', 'validated', 'verified', 'certified']),
            certifications=self.extract_evidence(text,
                ['certified', 'approval', 'homologation', 'compliance']),
            
            # Production & Market
            manufacturing_exists=self.detect_boolean_feature(text,
                ['manufactur', 'factory', 'production plant', 'assembly', 'produce']),
            manufacturing_scale=mfg_scale,
            in_market=self.detect_boolean_feature(text,
                ['available', 'on sale', 'buy', 'purchase', 'launched', 'selling']),
            has_customers=self.detect_boolean_feature(text,
                ['customer', 'user', 'buyer', 'client', 'consumer']),
            customer_count=customer_scale,
            revenue_generating=self.detect_boolean_feature(text,
                ['revenue', 'sales', 'profit', 'income', 'turnover', 'earning']),
            
            # Operational
            years_in_operation=years,
            deployment_scale='national' if numbers['locations'] > 10 else 'limited',
            
            # Evidence
            key_evidence=self.extract_evidence(text,
                ['customer', 'sold', 'launched', 'manufactur', 'production', 'market'])
        )
        
        return profile


# ============================================================
# PART 4: COMPARATIVE ANALYZER
# ============================================================

class ComparativeTRLAnalyzer:
    """Compare extracted profile with reference database to determine TRL"""
    
    def __init__(self):
        self.extractor = ProfileExtractor()
        self.reference_db = TRLReferenceDatabase()
        self.model = SentenceTransformer('all-MiniLM-L6-v2')
        
        # Precompute reference embeddings
        print("🔄 Loading reference database...")
        self._prepare_reference_embeddings()
    
    def _profile_to_text(self, profile: TechnologyProfile) -> str:
        """Convert profile to text for embedding"""
        parts = [
            f"Domain: {profile.domain}",
            f"Stage: {profile.stage}",
            f"Description: {profile.description}",
            f"Testing environment: {profile.testing_environment}",
            f"Manufacturing: {profile.manufacturing_scale}",
            f"Customers: {profile.customer_count}",
            f"In market: {profile.in_market}",
            f"Has customers: {profile.has_customers}",
            f"Revenue generating: {profile.revenue_generating}",
            f"Deployed: {profile.has_deployed_system}",
        ]
        return " | ".join(parts)
    
    def _profile_to_vector(self, profile: TechnologyProfile) -> np.ndarray:
        """Convert profile to numerical vector for comparison"""
        
        # Numerical features
        stage_map = {'concept': 0, 'development': 1, 'testing': 2, 'production': 3, 'commercial': 4}
        testing_map = {'none': 0, 'lab': 1, 'simulated': 2, 'relevant': 3, 'operational': 4}
        mfg_map = {'none': 0, 'pilot': 1, 'small': 2, 'mass': 3}
        customer_map = {'none': 0, 'few': 1, 'many': 2, 'mass market': 3}
        
        vector = [
            stage_map.get(profile.stage, 0) / 4,
            testing_map.get(profile.testing_environment, 0) / 4,
            mfg_map.get(profile.manufacturing_scale, 0) / 3,
            customer_map.get(profile.customer_count, 0) / 3,
            float(profile.has_theoretical_basis),
            float(profile.has_proof_of_concept),
            float(profile.has_prototype),
            float(profile.has_working_system),
            float(profile.has_tested_system),
            float(profile.has_validated_system),
            float(profile.has_deployed_system),
            float(profile.manufacturing_exists),
            float(profile.in_market),
            float(profile.has_customers),
            float(profile.revenue_generating),
            min(profile.years_in_operation / 10, 1),  # Normalize to 0-1
        ]
        
        return np.array(vector)
    
    def _prepare_reference_embeddings(self):
        """Prepare embeddings for all reference profiles"""
        self.reference_data = []
        
        for level, profile in self.reference_db.get_all_references():
            text = self._profile_to_text(profile)
            embedding = self.model.encode(text, convert_to_tensor=True)
            vector = self._profile_to_vector(profile)
            
            self.reference_data.append({
                'level': level,
                'profile': profile,
                'embedding': embedding,
                'vector': vector
            })
    
    def calculate_similarity(self, input_profile: TechnologyProfile) -> Dict[int, float]:
        """Calculate similarity scores with all reference profiles"""
        
        # Get input representations
        input_text = self._profile_to_text(input_profile)
        input_embedding = self.model.encode(input_text, convert_to_tensor=True)
        input_vector = self._profile_to_vector(input_profile)
        
        # Calculate similarities
        level_scores = defaultdict(list)
        
        for ref in self.reference_data:
            # Semantic similarity
            semantic_sim = float(util.cos_sim(input_embedding, ref['embedding']))
            
            # Vector similarity (structured features)
            vector_sim = 1 - np.linalg.norm(input_vector - ref['vector']) / np.sqrt(len(input_vector))
            
            # Combined similarity
            combined = semantic_sim * 0.4 + vector_sim * 0.6
            
            level_scores[ref['level']].append({
                'score': combined,
                'semantic': semantic_sim,
                'vector': vector_sim,
                'reference': ref['profile'].name
            })
        
        return level_scores
    
    def determine_trl(self, input_profile: TechnologyProfile) -> Dict:
        """Determine TRL level based on comparison"""
        
        level_scores = self.calculate_similarity(input_profile)
        
        # Calculate average score per level
        avg_scores = {}
        best_matches = {}
        
        for level, scores in level_scores.items():
            avg_scores[level] = np.mean([s['score'] for s in scores])
            best_match = max(scores, key=lambda x: x['score'])
            best_matches[level] = best_match
        
        # Find best matching level
        best_level = max(avg_scores, key=avg_scores.get)
        confidence = avg_scores[best_level]
        
        # Apply business logic adjustments
        # If strong commercial indicators, ensure TRL is high
        if (input_profile.in_market and 
            input_profile.has_customers and 
            input_profile.manufacturing_exists and
            input_profile.revenue_generating):
            best_level = max(best_level, 9)
            confidence = max(confidence, 0.9)
        
        return {
            'trl_level': best_level,
            'confidence': confidence,
            'all_scores': avg_scores,
            'best_matches': best_matches,
            'input_profile': input_profile
        }
    
    def analyze_pdf(self, pdf_path: str) -> Dict:
        """Complete analysis of a PDF document"""
        
        print("\n" + "="*70)
        print("         COMPARATIVE TRL ANALYSIS")
        print("="*70)
        
        # Extract profile
        print("\n📊 STEP 1: Extracting profile from document...")
        input_profile = self.extractor.extract_profile(pdf_path)
        
        # Show extracted profile
        print("\n📋 STEP 2: Extracted Profile Summary:")
        print("-"*50)
        print(f"   Domain: {input_profile.domain}")
        print(f"   Stage: {input_profile.stage}")
        print(f"   Testing Environment: {input_profile.testing_environment}")
        print(f"   Manufacturing: {input_profile.manufacturing_scale}")
        print(f"   In Market: {input_profile.in_market}")
        print(f"   Has Customers: {input_profile.has_customers}")
        print(f"   Revenue Generating: {input_profile.revenue_generating}")
        print(f"   Years in Operation: {input_profile.years_in_operation}")
        
        # Compare with references
        print("\n🔄 STEP 3: Comparing with reference database...")
        result = self.determine_trl(input_profile)
        
        # Print results
        print("\n" + "="*70)
        print("                      RESULTS")
        print("="*70)
        
        print(f"\n   🎯 DETECTED TRL LEVEL: {result['trl_level']}/9")
        print(f"   📊 Confidence: {result['confidence']:.1%}")
        
        # TRL description
        trl_desc = {
            1: "Basic principles observed",
            2: "Technology concept formulated",
            3: "Proof of concept",
            4: "Lab validation",
            5: "Validation in relevant environment",
            6: "Prototype demonstration",
            7: "Prototype in operational environment",
            8: "System complete and qualified",
            9: "System proven - FULLY COMMERCIAL"
        }
        print(f"\n   📋 {trl_desc[result['trl_level']]}")
        
        # Comparison scores
        print("\n   📈 Similarity Scores by TRL Level:")
        print("   " + "-"*45)
        
        for level in range(1, 10):
            score = result['all_scores'].get(level, 0)
            bar = "█" * int(score * 30)
            marker = " ◄── BEST MATCH" if level == result['trl_level'] else ""
            print(f"   TRL {level}: {score:.3f} |{bar}{marker}")
        
        # Best matching reference
        best_match = result['best_matches'].get(result['trl_level'], {})
        if best_match:
            print(f"\n   🔗 Most Similar Reference: {best_match.get('reference', 'N/A')}")
        
        # Evidence
        print("\n   📝 Key Evidence Found:")
        for i, evidence in enumerate(input_profile.key_evidence[:5], 1):
            print(f"      {i}. {evidence[:70]}...")
        
        print("\n" + "="*70)
        
        return result


# ============================================================
# PART 5: MAIN EXECUTION
# ============================================================

def main():
    """Main function to run the analyzer"""
    
    print("\n" + "🚀 "*20)
    print("\n       COMPARATIVE TRL ANALYZER")
    print("       Based on Reference Database Comparison")
    print("\n" + "🚀 "*20)
    
    # Initialize analyzer
    analyzer = ComparativeTRLAnalyzer()
    
    # Analyze PDF
    pdf_path = "batteries-second-life.pdf"  # Change this to your PDF
    result = analyzer.analyze_pdf(pdf_path)
    
    return result


if __name__ == "__main__":
    result = main()