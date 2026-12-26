module Api
  class UnitItemsController < ApplicationController
    def create
      unit = Unit.find(params[:unit_id])

      item = unit.unit_items.new(item_params)

      item.position = (unit.unit_items.maximum(:position) || 0) + 1

      if item.save
        render json: item, status: :created
      else
        render json: {
          errors: item.errors.full_messages
        }, status: :unprocessable_content
      end
    end

    def update
      item = UnitItem.find(params[:id])

      if item.update(item_params)
        render json: item
      else
        render json: {
          errors: item.errors.full_messages
        }, status: :unprocessable_content
      end
    end

    def destroy
      item = UnitItem.find(params[:id])

      if item.destroy
        render json: {
          message: "Ítem eliminado correctamente"
        }
      else
        render json: {
          errors: item.errors.full_messages
        }, status: :unprocessable_content
      end
    end

    private

    def item_params
      params.require(:unit_item).permit(
        :text,
        :kind,
        :done
      )
    end
  end
end