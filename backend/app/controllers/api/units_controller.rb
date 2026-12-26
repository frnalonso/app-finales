module Api
  class UnitsController < ApplicationController
    def create
      subject = Subject.find(params[:subject_id])

      unit = subject.units.new(unit_params)

      if unit.save
        render json: unit, status: :created
      else
        render json: {
          errors: unit.errors.full_messages
        }, status: :unprocessable_content
      end
    end

    def close
      unit = Unit.find(params[:id])

      if unit.close
        render json: {
          id: unit.id,
          closed: unit.closed?,
          progress: unit.progress
        }
      else
        render json: {
          errors: unit.errors.full_messages
        }, status: :unprocessable_content
      end
    end

    def update
      unit = Unit.find(params[:id])

      if unit.update(unit_params)
        render json: unit
      else
        render json: {
          errors: unit.errors.full_messages
        }, status: :unprocessable_content
      end
    end

  def destroy
    unit = Unit.find(params[:id])

    if unit.destroy
      render json: {
        message: "Unidad eliminada correctamente"
      }
    else
      render json: {
        errors: unit.errors.full_messages
      }, status: :unprocessable_content
    end
  end

    private

    def unit_params
      params.require(:unit).permit(
        :number,
        :title
      )
    end
  end
end