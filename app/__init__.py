from flask import Flask


def create_app():
    app = Flask(__name__)

    # 注册蓝图
    from .routes import main as main_blueprint
    app.register_blueprint(main_blueprint)

    return app