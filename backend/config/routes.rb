Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    get "dashboard", to: "dashboard#show"
    get "agenda", to: "agenda#show"

    resource :career, only: [:create, :update]

    resources :subjects, only: [:show, :create, :update, :destroy] do
      patch :approve, on: :member

      resources :units, only: [:create]
      resources :consultations, only: [:create]
    end

    resources :units, only: [:update, :destroy] do
      post :close, on: :member

      resources :unit_items, only: [:create]
    end

    resources :unit_items, only: [:update, :destroy]

    resources :consultations, only: [:update, :destroy]
  end
end