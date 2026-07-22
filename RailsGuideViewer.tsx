import React, { useState } from 'react';
import { Terminal, Copy, Check, Code2, Database, Shield, BookOpen, Layers } from 'lucide-react';

export const RailsGuideViewer: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const step1Commands = `# 1. Create a new Rails application with PostgreSQL and Tailwind CSS
rails new gaming_news_blog --database=postgresql --css=tailwind
cd gaming_news_blog

# 2. Add required gems to Gemfile
bundle add devise
bundle add meta-tags
bundle add friendly_id
bundle add sitemap_generator
bundle add avo # or administrate

# 3. Initialize gems
bundle exec rails generate devise:install
bundle exec rails generate friendly_id
bundle exec rails generate avo:install

# 4. Create Models & Database Schema
# Article Model (with title, content, meta_description, status, category_id, cpa_offer_id, views_count)
rails g model Category name:string slug:string:uniq description:text
rails g model CpaOffer name:string slug:string:uniq target_url:string payout:decimal badge_text:string description:text active:boolean total_clicks:integer conversion_rate:decimal
rails g model Article title:string slug:string:uniq summary:text content:text status:integer category:references cpa_offer:references views_count:integer published_at:datetime meta_title:string meta_description:string author_name:string
rails g model ClickLog cpa_offer:references ip_address:string user_agent:string referrer:string

# 5. Run Database Migrations
rails db:create db:migrate`;

  const articleModelCode = `# app/models/article.rb
class Article < ApplicationRecord
  extend FriendlyId
  friendly_id :title, use: :slugged

  # Enum for Article Status (Draft: 0, Published: 1)
  enum status: { draft: 0, published: 1 }

  # Associations
  belongs_to :category
  belongs_to :cpa_offer, optional: true

  # Validations
  validates :title, presence: true, length: { minimum: 5 }
  validates :content, presence: true
  validates :status, presence: true

  # Scopes for SEO and feeds
  scope :published_articles, -> { where(status: :published).order(published_at: :desc) }
  scope :by_category, ->(category_id) { where(category_id: category_id) if category_id.present? }

  # Read time calculation helper
  def estimated_read_time
    words = content.to_s.split.size
    minutes = (words / 200.0).ceil
    "#{minutes} min read"
  end
end`;

  const cpaOfferModelCode = `# app/models/cpa_offer.rb
class CpaOffer < ApplicationRecord
  extend FriendlyId
  friendly_id :name, use: :slugged

  # Associations
  has_many :articles, dependent: :nullify
  has_many :click_logs, dependent: :destroy

  # Validations
  validates :name, presence: true
  validates :target_url, presence: true, format: { with: URI::DEFAULT_PARSER.make_regexp(%w[http https]) }
  validates :payout, numericality: { greater_than_or_equal_to: 0 }

  # Helper to log click and increment counter
  def record_click!(ip_address:, user_agent:, referrer:)
    increment!(:total_clicks)
    click_logs.create!(
      ip_address: ip_address,
      user_agent: user_agent,
      referrer: referrer
    )
  end
end`;

  return (
    <div id="rails-blueprint-guide" className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-red-950 via-slate-900 to-rose-950 border border-red-500/30 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl">
            <Terminal className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white">
              Step 1: Ruby on Rails Initialization & Database Schema
            </h2>
            <p className="text-xs text-slate-300">
              Complete command-line instructions, Gemfile setup, models, and PostgreSQL migrations for production Rails deployment.
            </p>
          </div>
        </div>
      </div>

      {/* Terminal Commands Card */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Terminal className="w-4 h-4 text-rose-500" /> Terminal Initialization & Model Generators
          </h3>
          <button
            onClick={() => handleCopy('cmd', step1Commands)}
            className="p-1.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold flex items-center gap-1"
          >
            {copiedId === 'cmd' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedId === 'cmd' ? 'Copied Commands' : 'Copy Commands'}
          </button>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl font-mono text-xs text-slate-100 overflow-x-auto border border-slate-800">
          <pre>{step1Commands}</pre>
        </div>
      </div>

      {/* Rails Models Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Article Model */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Code2 className="w-4 h-4 text-indigo-500" /> app/models/article.rb
            </h3>
            <button
              onClick={() => handleCopy('art_model', articleModelCode)}
              className="p-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded text-[11px] font-bold flex items-center gap-1"
            >
              {copiedId === 'art_model' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
              Copy
            </button>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl font-mono text-[11px] text-amber-300 overflow-x-auto border border-slate-800">
            <pre>{articleModelCode}</pre>
          </div>
        </div>

        {/* CpaOffer Model */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Code2 className="w-4 h-4 text-amber-500" /> app/models/cpa_offer.rb
            </h3>
            <button
              onClick={() => handleCopy('cpa_model', cpaOfferModelCode)}
              className="p-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded text-[11px] font-bold flex items-center gap-1"
            >
              {copiedId === 'cpa_model' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
              Copy
            </button>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl font-mono text-[11px] text-emerald-400 overflow-x-auto border border-slate-800">
            <pre>{cpaOfferModelCode}</pre>
          </div>
        </div>

      </div>

    </div>
  );
};
