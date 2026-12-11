-- ==============================================================================
-- YOJANA SETU - SUPABASE POSTGRESQL SCHEMA (Migration 001)
-- Normalized relational schema with 22 core tables, foreign keys, and indexes
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. User Profiles (linked 1:1 with Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'citizen' CHECK (role IN ('citizen', 'admin')),
    avatar_url TEXT,
    mobile_number TEXT,
    date_of_birth DATE,
    gender TEXT CHECK (gender IN ('Male', 'Female', 'Other', 'Prefer Not to Say')),
    state TEXT DEFAULT 'Maharashtra',
    district TEXT,
    taluka TEXT,
    village TEXT,
    residential_address TEXT,
    education TEXT,
    occupation TEXT,
    annual_family_income NUMERIC(12, 2),
    caste_category TEXT,
    disability_status BOOLEAN DEFAULT FALSE,
    disability_percentage INTEGER DEFAULT 0 CHECK (disability_percentage >= 0 AND disability_percentage <= 100),
    marital_status TEXT,
    preferred_language TEXT NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'mr', 'hi')),
    theme_preference TEXT NOT NULL DEFAULT 'light' CHECK (theme_preference IN ('light', 'dark')),
    deletion_requested BOOLEAN DEFAULT FALSE,
    deletion_requested_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Schemes Master Table
CREATE TABLE IF NOT EXISTS public.schemes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scheme_code TEXT UNIQUE NOT NULL,
    gov_level TEXT NOT NULL CHECK (gov_level IN ('Central', 'Maharashtra')),
    department TEXT NOT NULL,
    category TEXT NOT NULL,
    target_beneficiaries TEXT NOT NULL,
    state_applicable TEXT NOT NULL DEFAULT 'Maharashtra',
    min_age INTEGER,
    max_age INTEGER,
    income_limit NUMERIC(12, 2),
    gender_requirement TEXT DEFAULT 'All',
    caste_requirement TEXT DEFAULT 'All',
    occupation_requirement TEXT DEFAULT 'All',
    residence_requirement TEXT DEFAULT 'All',
    education_requirement TEXT DEFAULT 'All',
    disability_requirement BOOLEAN DEFAULT FALSE,
    application_deadline TEXT DEFAULT 'Not Available',
    official_apply_url TEXT NOT NULL,
    official_source_url TEXT NOT NULL,
    last_verified_date DATE NOT NULL,
    status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive', 'Verification Required')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Scheme Translations (en, mr, hi)
CREATE TABLE IF NOT EXISTS public.scheme_translations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scheme_id UUID NOT NULL REFERENCES public.schemes(id) ON DELETE CASCADE,
    language TEXT NOT NULL CHECK (language IN ('en', 'mr', 'hi')),
    scheme_name TEXT NOT NULL,
    purpose TEXT NOT NULL,
    description TEXT NOT NULL,
    target_beneficiary_text TEXT NOT NULL,
    benefits_summary TEXT NOT NULL,
    eligibility_summary TEXT NOT NULL,
    application_procedure TEXT NOT NULL,
    UNIQUE (scheme_id, language)
);

-- 4. Structured Eligibility Rules
CREATE TABLE IF NOT EXISTS public.scheme_eligibility_rules (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scheme_id UUID NOT NULL REFERENCES public.schemes(id) ON DELETE CASCADE,
    field_name TEXT NOT NULL,
    operator TEXT NOT NULL CHECK (operator IN ('lte', 'gte', 'eq', 'neq', 'in', 'bool_true')),
    expected_value JSONB NOT NULL,
    is_mandatory BOOLEAN NOT NULL DEFAULT TRUE,
    description_en TEXT NOT NULL,
    description_mr TEXT NOT NULL,
    description_hi TEXT NOT NULL
);

-- 5. Scheme Benefits
CREATE TABLE IF NOT EXISTS public.scheme_benefits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scheme_id UUID NOT NULL REFERENCES public.schemes(id) ON DELETE CASCADE,
    benefit_type TEXT NOT NULL,
    amount_or_value TEXT NOT NULL,
    description_en TEXT NOT NULL,
    description_mr TEXT NOT NULL,
    description_hi TEXT NOT NULL
);

-- 6. Scheme Required Documents
CREATE TABLE IF NOT EXISTS public.scheme_required_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scheme_id UUID NOT NULL REFERENCES public.schemes(id) ON DELETE CASCADE,
    doc_type TEXT NOT NULL,
    is_mandatory BOOLEAN NOT NULL DEFAULT TRUE,
    description_en TEXT NOT NULL,
    description_mr TEXT NOT NULL,
    description_hi TEXT NOT NULL
);

-- 7. Scheme Source Verification Records
CREATE TABLE IF NOT EXISTS public.scheme_sources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scheme_id UUID NOT NULL REFERENCES public.schemes(id) ON DELETE CASCADE,
    portal_name TEXT NOT NULL,
    source_url TEXT NOT NULL,
    verified_at DATE NOT NULL,
    verification_notes TEXT
);

-- 8. Scheme Verification & Update History
CREATE TABLE IF NOT EXISTS public.scheme_verification_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scheme_id UUID NOT NULL REFERENCES public.schemes(id) ON DELETE CASCADE,
    previous_value JSONB,
    new_value JSONB,
    updated_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    reason TEXT NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Family Members
CREATE TABLE IF NOT EXISTS public.family_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    relationship TEXT NOT NULL CHECK (relationship IN ('Father', 'Mother', 'Husband', 'Wife', 'Son', 'Daughter', 'Other Dependent')),
    date_of_birth DATE,
    gender TEXT CHECK (gender IN ('Male', 'Female', 'Other')),
    education TEXT,
    occupation TEXT,
    annual_income NUMERIC(12, 2),
    caste_category TEXT,
    disability_status BOOLEAN DEFAULT FALSE,
    marital_status TEXT,
    state TEXT DEFAULT 'Maharashtra',
    district TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. User Documents (Private storage metadata)
CREATE TABLE IF NOT EXISTS public.user_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    family_member_id UUID REFERENCES public.family_members(id) ON DELETE SET NULL,
    doc_type TEXT NOT NULL,
    file_name TEXT NOT NULL,
    storage_path TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    file_size INTEGER NOT NULL,
    consent_given BOOLEAN NOT NULL DEFAULT TRUE,
    uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. Document Extracted Data (OCR output - masked sensitive IDs)
CREATE TABLE IF NOT EXISTS public.document_extracted_data (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    document_id UUID NOT NULL UNIQUE REFERENCES public.user_documents(id) ON DELETE CASCADE,
    extracted_name TEXT,
    extracted_dob TEXT,
    extracted_address TEXT,
    certificate_number_masked TEXT,
    extracted_income NUMERIC(12, 2),
    issue_date TEXT,
    validity_date TEXT,
    language_detected TEXT,
    ocr_confidence NUMERIC(5, 2),
    raw_snippet_masked TEXT,
    extracted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. Document Verification Results
CREATE TABLE IF NOT EXISTS public.document_verification_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    document_id UUID NOT NULL UNIQUE REFERENCES public.user_documents(id) ON DELETE CASCADE,
    detected_doc_type TEXT,
    verification_status TEXT NOT NULL CHECK (verification_status IN ('Verified', 'Needs Review', 'Mismatch Detected', 'Unreadable', 'Expired', 'Missing Document')),
    confidence_score NUMERIC(5, 2) NOT NULL DEFAULT 0,
    mismatches_json JSONB NOT NULL DEFAULT '[]'::jsonb,
    missing_fields_json JSONB NOT NULL DEFAULT '[]'::jsonb,
    advisory_note TEXT NOT NULL,
    verified_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. Eligibility Evaluation Results
CREATE TABLE IF NOT EXISTS public.eligibility_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    family_member_id UUID REFERENCES public.family_members(id) ON DELETE CASCADE,
    scheme_id UUID NOT NULL REFERENCES public.schemes(id) ON DELETE CASCADE,
    status TEXT NOT NULL CHECK (status IN ('ELIGIBLE', 'NOT_ELIGIBLE', 'NEED_MORE_INFO')),
    satisfied_conditions JSONB NOT NULL DEFAULT '[]'::jsonb,
    failed_conditions JSONB NOT NULL DEFAULT '[]'::jsonb,
    missing_fields JSONB NOT NULL DEFAULT '[]'::jsonb,
    evaluation_log JSONB NOT NULL DEFAULT '[]'::jsonb,
    evaluated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 14. ML Scheme Recommendations
CREATE TABLE IF NOT EXISTS public.scheme_recommendations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    family_member_id UUID REFERENCES public.family_members(id) ON DELETE CASCADE,
    scheme_id UUID NOT NULL REFERENCES public.schemes(id) ON DELETE CASCADE,
    ml_relevance_score NUMERIC(5, 4) NOT NULL,
    model_used TEXT NOT NULL DEFAULT 'RandomForestClassifier',
    reasons JSONB NOT NULL DEFAULT '[]'::jsonb,
    generated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. Saved Schemes / Wishlist
CREATE TABLE IF NOT EXISTS public.saved_schemes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    scheme_id UUID NOT NULL REFERENCES public.schemes(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, scheme_id)
);

-- 16. Scheme Comparisons History
CREATE TABLE IF NOT EXISTS public.scheme_comparisons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    scheme_ids JSONB NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 17. Chatbot Conversations
CREATE TABLE IF NOT EXISTS public.chatbot_conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL DEFAULT 'New Welfare Query',
    language TEXT NOT NULL DEFAULT 'en',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 18. Chatbot Messages
CREATE TABLE IF NOT EXISTS public.chatbot_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL REFERENCES public.chatbot_conversations(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    sender TEXT NOT NULL CHECK (sender IN ('user', 'bot')),
    message_text TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'en',
    sources JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 19. Admin Audit Logs
CREATE TABLE IF NOT EXISTS public.admin_audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admin_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    target_table TEXT NOT NULL,
    target_id TEXT,
    details JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 20. User Consents (Privacy Compliance)
CREATE TABLE IF NOT EXISTS public.user_consents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    consent_type TEXT NOT NULL,
    granted BOOLEAN NOT NULL DEFAULT FALSE,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, consent_type)
);

-- 21. User Feedback & Scheme Error Reports
CREATE TABLE IF NOT EXISTS public.feedback_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    scheme_id UUID REFERENCES public.schemes(id) ON DELETE SET NULL,
    report_type TEXT NOT NULL CHECK (report_type IN ('incorrect_info', 'broken_link', 'general_feedback', 'feature_request')),
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Reviewed', 'Resolved')),
    admin_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 22. Search History
CREATE TABLE IF NOT EXISTS public.search_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    query TEXT NOT NULL,
    filters JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==============================================================================
-- INDEXES FOR PERFORMANCE
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_schemes_category ON public.schemes(category);
CREATE INDEX IF NOT EXISTS idx_schemes_gov_level ON public.schemes(gov_level);
CREATE INDEX IF NOT EXISTS idx_schemes_status ON public.schemes(status);
CREATE INDEX IF NOT EXISTS idx_scheme_trans_lang ON public.scheme_translations(scheme_id, language);
CREATE INDEX IF NOT EXISTS idx_scheme_rules_scheme ON public.scheme_eligibility_rules(scheme_id);
CREATE INDEX IF NOT EXISTS idx_scheme_docs_scheme ON public.scheme_required_documents(scheme_id);
CREATE INDEX IF NOT EXISTS idx_family_user ON public.family_members(user_id);
CREATE INDEX IF NOT EXISTS idx_user_docs_user ON public.user_documents(user_id);
CREATE INDEX IF NOT EXISTS idx_elig_user ON public.eligibility_results(user_id, family_member_id);
CREATE INDEX IF NOT EXISTS idx_rec_user ON public.scheme_recommendations(user_id, family_member_id);
CREATE INDEX IF NOT EXISTS idx_chat_msg_conv ON public.chatbot_messages(conversation_id);

-- ==============================================================================
-- FUNCTIONS & TRIGGERS
-- ==============================================================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_schemes_updated_at ON public.schemes;
CREATE TRIGGER trg_schemes_updated_at
    BEFORE UPDATE ON public.schemes
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_family_updated_at ON public.family_members;
CREATE TRIGGER trg_family_updated_at
    BEFORE UPDATE ON public.family_members
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Automatically create profile on Supabase Auth signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, full_name, email, preferred_language, theme_preference)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'full_name', 'Citizen User'),
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'preferred_language', 'en'),
        'light'
    )
    ON CONFLICT (id) DO NOTHING;

    INSERT INTO public.user_consents (user_id, consent_type, granted)
    VALUES
        (NEW.id, 'profile_processing', TRUE),
        (NEW.id, 'ocr_extraction', TRUE)
    ON CONFLICT (user_id, consent_type) DO NOTHING;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
