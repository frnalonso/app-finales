Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    get "dashboard", to: "dashboard#show"
    get "agenda", to: "agenda#show"

    resources :subjects, only: [:create]
  end
end